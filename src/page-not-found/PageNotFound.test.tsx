import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import PageNotFound from './PageNotFound'
import type { Photo } from '../types'

afterEach(cleanup)

const makePhoto = (id: string): Photo => ({
    id,
    photo: { url: `photos/${id}.webp`, width: 1280, height: 848 },
    photo2x: { url: `photos/${id}@2x.webp`, width: 2560, height: 1696 },
    thumbnail: { url: `thumbnails/${id}.webp`, width: 755, height: 500 },
    thumbnail2x: { url: `thumbnails/${id}@2x.webp`, width: 1510, height: 1000 },
    blurredThumbnailPlaceholderUrl: '',
})

const renderPageNotFound = (photos: Photo[]) =>
    render(
        <MemoryRouter>
            <PageNotFound photos={photos} photoLibraryEndpoint='/lib/' />
        </MemoryRouter>,
    )

describe('PageNotFound', () => {
    it('explains the error and links back to the gallery', () => {
        renderPageNotFound([makePhoto('a'), makePhoto('b')])

        expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Back to photo library/i })).toHaveAttribute(
            'href',
            '/',
        )
    })

    it('shows a photograph taken from the library', () => {
        renderPageNotFound([makePhoto('a'), makePhoto('b')])

        const image = screen.getByRole('img', { name: /photograph from the gallery/i })
        expect(['/lib/thumbnails/a.webp', '/lib/thumbnails/b.webp']).toContain(
            image.getAttribute('src'),
        )
        expect(image.getAttribute('srcset')).toMatch(/\/lib\/thumbnails\/[ab]@2x\.webp 2x/)
    })

    it('renders without an image when the library is empty', () => {
        renderPageNotFound([])

        expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })
})
