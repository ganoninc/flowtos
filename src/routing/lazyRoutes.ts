import { lazy } from 'react'

const loadPhotos = () => import('../photos/Photos')
const loadAlbums = () => import('../albums/Albums')
const loadAlbum = () => import('../albums/Album')
const loadAbout = () => import('../about/About')
const loadPageNotFound = () => import('../page-not-found/PageNotFound')

export const LazyPhotos = lazy(loadPhotos)
export const LazyAlbums = lazy(loadAlbums)
export const LazyAlbum = lazy(loadAlbum)
export const LazyAbout = lazy(loadAbout)
export const LazyPageNotFound = lazy(loadPageNotFound)

// Route components preloaded when the main thread has spare time.
// PageNotFound is excluded: it is only reached from an unknown URL.
export const routeLoaders = [loadPhotos, loadAlbums, loadAlbum, loadAbout]
