import { routeLoaders } from './lazyRoutes'

export const preloadRouteChunks = async (): Promise<void> => {
    await Promise.all(routeLoaders.map((load) => load()))
}
