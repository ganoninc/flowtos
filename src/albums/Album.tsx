import { NavLink, useParams, useNavigate } from 'react-router'
import Photos from '../photos/Photos'
import type { Album as AlbumType, Photo } from '../types'
import BackSignImg from './back-sign.svg'
import { Route } from '../routes'

import './Album.scss'
import React, { useEffect, useRef, useState } from 'react'

type AlbumProps = {
    albumList: AlbumType[]
    sharedPhotosData: Photo[]
    photoLibraryEndpoint: string
}

const Album = (props: AlbumProps) => {
    const { albumList, sharedPhotosData, photoLibraryEndpoint } = props
    const { albumId } = useParams()

    const navigate = useNavigate()
    const albumDivRef = useRef<null | HTMLDivElement>(null)
    const navigateToAlbumsTimeoutRef = useRef<null | ReturnType<typeof setTimeout>>(null)

    if (albumId === undefined) throw new Error('Missing albumId')

    const albumData = albumList.find((album) => album.encodedName === encodeURI(albumId))

    if (albumData === undefined) throw new Error('Missing albumData')

    const handleBackToAlbumsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
            return
        }
        e.preventDefault()

        if (navigateToAlbumsTimeoutRef.current !== null || !albumDivRef.current) {
            return
        }

        albumDivRef.current.classList.add('closing')

        navigateToAlbumsTimeoutRef.current = setTimeout(() => {
            navigate(Route.ALBUMS)
        }, 300)
    }

    useEffect(() => {
        return () => {
            if (navigateToAlbumsTimeoutRef.current) {
                clearTimeout(navigateToAlbumsTimeoutRef.current)
            }
        }
    }, [])

    return (
        <div className='album' ref={albumDivRef}>
            <div className='album-header pt-1 pb-4'>
                <NavLink onClick={handleBackToAlbumsClick} to={Route.ALBUMS}>
                    <div className='action-btn-left'>
                        <img className='back-sign' src={BackSignImg} alt='Back sign' height={33} />
                        <span className='label'>Albums</span>
                    </div>
                </NavLink>
                <div className='album-title'>
                    <h3>{albumData.name}</h3>
                </div>
            </div>
            <Photos
                photoList={albumData.photos}
                sharedPhotosData={sharedPhotosData}
                photoLibraryEndpoint={photoLibraryEndpoint}
            />
        </div>
    )
}

export default Album
