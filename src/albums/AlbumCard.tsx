import { useNavigate } from 'react-router'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { RouteBuilder } from '../routing/routes'
import { Col } from 'react-bootstrap'
import type { ScrollPosition } from 'react-lazy-load-image-component'

import './AlbumCard.scss'

type AlbumCardProps = {
    name: string
    albumId: string
    cover: string
    cover2x: string
    placeholderSrc: string
    scrollPosition: ScrollPosition
}

const AlbumCard = (props: AlbumCardProps) => {
    const { name, albumId, cover, cover2x, placeholderSrc, scrollPosition } = props
    const navigate = useNavigate()

    const openAlbum = () => {
        navigate(RouteBuilder.buildViewAlbumRoute(albumId))
    }

    return (
        <Col xs={12} sm={12} md={6} lg={4} xl={3} className='mb-4'>
            <div className='album-card' onClick={openAlbum}>
                <LazyLoadImage
                    alt={name}
                    scrollPosition={scrollPosition}
                    effect='blur'
                    placeholderSrc={placeholderSrc}
                    src={cover}
                    className='cover'
                    srcSet={cover + ' 1x, ' + cover2x + ' 2x'}
                    threshold={250}
                    wrapperClassName='lazy-loader'
                />
                <span className='py-2 name'>{name}</span>
            </div>
        </Col>
    )
}

export default AlbumCard
