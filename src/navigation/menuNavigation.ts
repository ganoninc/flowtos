import { MenuItemKey } from './menuItemKey'
import { Route } from '../routing/routes'

export type SlideDirection = 'from-left' | 'from-right'

const normalizePathname = (pathname: string): string => {
    const withoutTrailingSlash = pathname.replace(/\/+$/, '')
    return withoutTrailingSlash === '' ? Route.HOME : withoutTrailingSlash
}

export const getActiveMenuItemKey = (pathname: string): MenuItemKey => {
    const normalizedPathname = normalizePathname(pathname)

    if (normalizedPathname === Route.HOME || normalizedPathname.startsWith('/photos/')) {
        return MenuItemKey.LATEST_PHOTOS
    }

    if (normalizedPathname === Route.ALBUMS || normalizedPathname.startsWith('/albums/')) {
        return MenuItemKey.ALBUMS
    }

    if (normalizedPathname === Route.ABOUT) {
        return MenuItemKey.ABOUT
    }

    return MenuItemKey.PAGE_NOT_FOUND
}

export const getMenuItems = (displayAlbums: boolean): MenuItemKey[] => {
    const items = [MenuItemKey.LATEST_PHOTOS]
    if (displayAlbums) {
        items.push(MenuItemKey.ALBUMS)
    }
    items.push(MenuItemKey.ABOUT)
    return items
}

export const getSlideDirection = (
    previousIndex: number | null,
    currentIndex: number,
): SlideDirection | null => {
    if (previousIndex === null || currentIndex < 0 || previousIndex === currentIndex) {
        return null
    }

    return currentIndex > previousIndex ? 'from-right' : 'from-left'
}
