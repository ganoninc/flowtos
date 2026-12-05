export const preloadRouteChunks = async (): Promise<void> => {
    await Promise.all([
        import('../photos/Photos'),
        import('../albums/Albums'),
        import('../albums/Album'),
        import('../about/About'),
    ])
}
