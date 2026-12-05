import { useState } from 'react'
import { Link } from 'react-router'
import { Route } from '../routing/routes'
import type { Photo } from '../types'

import './PageNotFound.scss'

type PageNotFoundProps = {
    photos: Photo[]
    photoLibraryEndpoint: string
}

const PageNotFound = (props: PageNotFoundProps) => {
    const { photos, photoLibraryEndpoint } = props
    // Picked once per mount so the illustration stays put while the page is open,
    // but changes the next time the visitor lands here.
    const [randomPhoto] = useState(() => photos[Math.floor(Math.random() * photos.length)])

    return (
        <div className='page-not-found'>
            {randomPhoto !== undefined && (
                <img
                    className='mb-4 page-not-found-photo'
                    src={photoLibraryEndpoint + randomPhoto.thumbnail.url}
                    srcSet={`${photoLibraryEndpoint + randomPhoto.thumbnail.url} 1x, ${photoLibraryEndpoint + randomPhoto.thumbnail2x.url} 2x`}
                    alt='A photograph from the gallery'
                />
            )}
            <h3 className='mb-4'>Page not found</h3>
            <p className='mb-4'>
                We couldn't find the photo or page you're looking for. It may have been deleted,
                moved, or the link might be incorrect.
            </p>
            <Link className='mb-5' to={Route.HOME}>
                Back to photo library
            </Link>
        </div>
    )
}

export default PageNotFound
