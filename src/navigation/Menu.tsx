import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import Nav from 'react-bootstrap/Nav'
import { useNavigate } from 'react-router'
import { MenuItemKey } from './menuItemKey'
import { Route } from '../routing/routes'

import './Menu.scss'

export type MenuProps = {
    displayAlbums: boolean
    activeItemKey: MenuItemKey
}

const INDICATOR_HEIGHT = 4

const Menu = (props: MenuProps) => {
    const { displayAlbums, activeItemKey } = props
    const navigate = useNavigate()
    const menuRef = useRef<HTMLDivElement>(null)
    const indicatorRef = useRef<HTMLSpanElement>(null)

    const measureIndicator = useCallback(() => {
        const activeLink = menuRef.current?.querySelector<HTMLElement>('.nav-link.active')
        const indicator = indicatorRef.current
        if (activeLink === null || activeLink === undefined || indicator === null) return

        indicator.style.left = `${activeLink.offsetLeft}px`
        indicator.style.top = `${activeLink.offsetTop + activeLink.offsetHeight - INDICATOR_HEIGHT}px`
        indicator.style.width = `${activeLink.offsetWidth}px`
    }, [])

    useLayoutEffect(() => {
        measureIndicator()
    }, [measureIndicator, activeItemKey, displayAlbums])

    useEffect(() => {
        window.addEventListener('resize', measureIndicator)

        if (document.fonts !== undefined) {
            document.fonts.ready.then(measureIndicator).catch(() => undefined)
        }

        return () => window.removeEventListener('resize', measureIndicator)
    }, [measureIndicator])

    const onSelectHandler = (selectedKey: string | null) => {
        switch (selectedKey) {
            case MenuItemKey.LATEST_PHOTOS:
                navigate(Route.HOME)
                break
            case MenuItemKey.ALBUMS:
                if (activeItemKey !== MenuItemKey.ALBUMS) {
                    navigate(Route.ALBUMS)
                }
                break
            case MenuItemKey.ABOUT:
                navigate(Route.ABOUT)
                break
            default:
                navigate(Route.HOME)
        }
    }

    return (
        <div className='menu' ref={menuRef}>
            <Nav
                className='justify-content-center pt-2 pb-4'
                activeKey={activeItemKey}
                onSelect={onSelectHandler}
            >
                <Nav.Item>
                    <Nav.Link eventKey={MenuItemKey.LATEST_PHOTOS}>Latest Photos</Nav.Link>
                </Nav.Item>
                {displayAlbums && (
                    <Nav.Item>
                        <Nav.Link eventKey={MenuItemKey.ALBUMS}>Albums</Nav.Link>
                    </Nav.Item>
                )}
                <Nav.Item>
                    <Nav.Link eventKey={MenuItemKey.ABOUT}>About</Nav.Link>
                </Nav.Item>
            </Nav>
            <span className='menu-indicator' ref={indicatorRef} aria-hidden='true' />
        </div>
    )
}

export default Menu
