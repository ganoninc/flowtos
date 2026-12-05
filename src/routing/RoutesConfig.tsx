import { ReactElement } from 'react'
import { Routes, Route } from 'react-router'
import { GATracker } from '../analytics/GATracker'
import { Route as RoutePath } from './routes'

type RoutesConfigProps = {
    Photos: ReactElement
    Albums: ReactElement
    Album: ReactElement
    About: ReactElement
    PageNotFound: ReactElement
    SSRRedirect: ReactElement
}

const RoutesConfig = (props: RoutesConfigProps) => {
    const { Photos, Albums, Album, About, PageNotFound, SSRRedirect } = props

    return (
        <Routes>
            <Route
                path={RoutePath.VIEW_PHOTO_IN_ALL_PHOTOS}
                element={<GATracker>{Photos}</GATracker>}
            />
            <Route path={RoutePath.VIEW_ALBUM} element={<GATracker>{Album}</GATracker>} />
            <Route path={RoutePath.VIEW_PHOTO_IN_ALBUM} element={<GATracker>{Album}</GATracker>} />
            <Route path={RoutePath.ALBUMS} element={<GATracker>{Albums}</GATracker>} />
            <Route path={RoutePath.ABOUT} element={<GATracker>{About}</GATracker>} />
            <Route
                path={RoutePath.SSR_VIEW_PHOTO_IN_ALL_PHOTOS}
                element={<GATracker>{SSRRedirect}</GATracker>}
            />
            <Route path={RoutePath.SSR_VIEW_ALBUM} element={<GATracker>{SSRRedirect}</GATracker>} />
            <Route
                path={RoutePath.SSR_VIEW_PHOTO_IN_ALBUM}
                element={<GATracker>{SSRRedirect}</GATracker>}
            />
            <Route path={RoutePath.SSR_ALBUMS} element={<GATracker>{SSRRedirect}</GATracker>} />
            <Route path={RoutePath.SSR_ABOUT} element={<GATracker>{SSRRedirect}</GATracker>} />
            <Route path={RoutePath.SSR_HOME} element={<GATracker>{SSRRedirect}</GATracker>} />
            <Route path={RoutePath.HOME} element={<GATracker>{Photos}</GATracker>} />
            <Route path='*' element={<GATracker>{PageNotFound}</GATracker>} />
        </Routes>
    )
}

export default RoutesConfig
