import { useParams, useMatch, Navigate } from 'react-router'
import LoadingIndicator from '../components/LoadingIndicator'
import { Route, RouteBuilder } from './routes'

const SSRRedirect = () => {
    const { photoId, albumId } = useParams()

    const isAboutPage = useMatch({
        path: Route.SSR_ABOUT,
    })

    const isAlbumsPage = useMatch({
        path: Route.SSR_ALBUMS,
    })

    let navigateTo: string = Route.HOME

    if (albumId !== undefined && photoId !== undefined) {
        navigateTo = RouteBuilder.buildViewPhotoInAlbumRoute(photoId, albumId)
    } else if (albumId !== undefined) {
        navigateTo = RouteBuilder.buildViewAlbumRoute(albumId)
    } else if (isAlbumsPage !== null) {
        navigateTo = Route.ALBUMS
    } else if (photoId !== undefined) {
        navigateTo = RouteBuilder.buildViewPhotoInAllPhotosRoute(photoId)
    } else if (isAboutPage !== null) {
        navigateTo = Route.ABOUT
    }

    return (
        <>
            <LoadingIndicator></LoadingIndicator>
            <Navigate to={navigateTo} replace />
        </>
    )
}

export default SSRRedirect
