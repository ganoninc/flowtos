import { Suspense, useCallback, useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import Menu from '../navigation/Menu'
import RoutesConfig from '../routing/RoutesConfig'
import LoadingIndicator from '../components/LoadingIndicator'
import ContentReady from '../components/ContentReady'
import ErrorBoundary from '../components/ErrorBoundary'
import SSRRedirect from '../routing/SSRRedirect'
import { getActiveMenuItemKey, getMenuItems, getSlideDirection } from '../navigation/menuNavigation'
import { preloadRouteChunks } from '../routing/preloadRoutes'
import {
    LazyAbout,
    LazyAlbum,
    LazyAlbums,
    LazyPageNotFound,
    LazyPhotos,
} from '../routing/lazyRoutes'
import type { PhotoLibraryIndex } from '../types'

type MainContentProps = {
    photoLibraryIndex: PhotoLibraryIndex
    photoLibraryEndpoint: string
}

const MainContent = ({ photoLibraryIndex, photoLibraryEndpoint }: MainContentProps) => {
    const location = useLocation()
    const activeItemKey = getActiveMenuItemKey(location.pathname)
    const displayAlbums = photoLibraryIndex.albums.length > 0
    const activeIndex = getMenuItems(displayAlbums).indexOf(activeItemKey)

    const previousIndexRef = useRef<number | null>(null)

    useEffect(() => {
        const preload = () => {
            void preloadRouteChunks()
        }

        // Preload the other route components when the main thread has spare time
        if (window.requestIdleCallback !== undefined) {
            const handle = window.requestIdleCallback(preload)
            return () => window.cancelIdleCallback(handle)
        }

        // Some web browsers (Safari) don't support requestIdleCallback,
        // we simulate it using the event loop via a timeout
        const handle = window.setTimeout(preload, 1000)
        return () => window.clearTimeout(handle)
    }, [])

    // Only starts the slide once the routed content has actually been committed, so the
    // loading fallback is never part of the animation.
    const revealContent = useCallback(
        (node: HTMLDivElement) => {
            const previousIndex = previousIndexRef.current
            if (activeIndex >= 0) {
                previousIndexRef.current = activeIndex
            }

            const direction = getSlideDirection(previousIndex, activeIndex)
            if (direction !== null) {
                node.classList.add(`menu-content--${direction}`)
            }
        },
        [activeIndex],
    )

    return (
        <>
            <Menu displayAlbums={displayAlbums} activeItemKey={activeItemKey} />
            <ErrorBoundary key={activeItemKey}>
                <Suspense fallback={<LoadingIndicator />}>
                    <ContentReady key={activeItemKey} onReady={revealContent}>
                        <RoutesConfig
                            Photos={
                                <LazyPhotos
                                    photoList={photoLibraryIndex.allPhotos}
                                    sharedPhotosData={photoLibraryIndex.sharedPhotosData}
                                    photoLibraryEndpoint={photoLibraryEndpoint}
                                />
                            }
                            Albums={
                                <LazyAlbums
                                    albumList={photoLibraryIndex.albums}
                                    sharedPhotosData={photoLibraryIndex.sharedPhotosData}
                                    photoLibraryEndpoint={photoLibraryEndpoint}
                                />
                            }
                            Album={
                                <LazyAlbum
                                    albumList={photoLibraryIndex.albums}
                                    sharedPhotosData={photoLibraryIndex.sharedPhotosData}
                                    photoLibraryEndpoint={photoLibraryEndpoint}
                                />
                            }
                            About={
                                <LazyAbout
                                    models={photoLibraryIndex.models}
                                    photoLibraryEndpoint={photoLibraryEndpoint}
                                />
                            }
                            PageNotFound={
                                <LazyPageNotFound
                                    photos={photoLibraryIndex.sharedPhotosData}
                                    photoLibraryEndpoint={photoLibraryEndpoint}
                                />
                            }
                            SSRRedirect={<SSRRedirect />}
                        />
                    </ContentReady>
                </Suspense>
            </ErrorBoundary>
        </>
    )
}

export default MainContent
