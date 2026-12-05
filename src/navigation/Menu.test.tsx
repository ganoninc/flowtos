import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import Menu from './Menu'
import { MenuItemKey } from './menuItemKey'

const renderMenu = (activeItemKey: MenuItemKey, displayAlbums = true) =>
    render(
        <MemoryRouter>
            <Menu displayAlbums={displayAlbums} activeItemKey={activeItemKey} />
        </MemoryRouter>,
    )

describe('Menu', () => {
    it('renders the sliding indicator over the active item', () => {
        const { container } = renderMenu(MenuItemKey.ALBUMS)

        const activeLink = container.querySelector('.nav-link.active')
        expect(activeLink).toHaveTextContent('Albums')
        expect(container.querySelector('.menu-indicator')).toBeInTheDocument()
    })

    it('does not render the Albums item when albums are hidden', () => {
        const { container } = renderMenu(MenuItemKey.LATEST_PHOTOS, false)

        expect(container).toHaveTextContent('Latest Photos')
        expect(container).not.toHaveTextContent('Albums')
        expect(container).toHaveTextContent('About')
    })
})
