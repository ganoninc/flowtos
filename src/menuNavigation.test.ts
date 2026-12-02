import { describe, expect, it } from 'vitest'
import { MenuItemKey } from './menuItemKey'
import { getActiveMenuItemKey, getMenuItems, getSlideDirection } from './menuNavigation'

describe('getActiveMenuItemKey', () => {
    it.each([
        ['/', MenuItemKey.LATEST_PHOTOS],
        ['/photos/photo-1', MenuItemKey.LATEST_PHOTOS],
        ['/albums', MenuItemKey.ALBUMS],
        ['/albums/summer', MenuItemKey.ALBUMS],
        ['/albums/summer/photo-1', MenuItemKey.ALBUMS],
        ['/about', MenuItemKey.ABOUT],
        ['/about/', MenuItemKey.ABOUT],
        ['/wrong-url/', MenuItemKey.PAGE_NOT_FOUND],
    ])('maps %s to %s', (pathname, expected) => {
        expect(getActiveMenuItemKey(pathname)).toBe(expected)
    })
})

describe('getMenuItems', () => {
    it('includes Albums between Latest Photos and About when albums are displayed', () => {
        expect(getMenuItems(true)).toEqual([
            MenuItemKey.LATEST_PHOTOS,
            MenuItemKey.ALBUMS,
            MenuItemKey.ABOUT,
        ])
    })

    it('omits Albums when albums are hidden', () => {
        expect(getMenuItems(false)).toEqual([MenuItemKey.LATEST_PHOTOS, MenuItemKey.ABOUT])
    })
})

describe('getSlideDirection', () => {
    it('slides content in from the right when moving to a link further right', () => {
        expect(getSlideDirection(0, 1)).toBe('from-right')
        expect(getSlideDirection(0, 2)).toBe('from-right')
    })

    it('slides content in from the left when moving to a link further left', () => {
        expect(getSlideDirection(2, 1)).toBe('from-left')
        expect(getSlideDirection(2, 0)).toBe('from-left')
    })

    it('does not animate when the active item does not change', () => {
        expect(getSlideDirection(1, 1)).toBeNull()
    })

    it('does not animate on the first render or when there is no active item', () => {
        expect(getSlideDirection(null, 0)).toBeNull()
        expect(getSlideDirection(0, -1)).toBeNull()
    })
})
