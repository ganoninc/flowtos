import { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router'
import { ErrorMessage } from '../components/ErrorMessage'
import LoadingIndicator from '../components/LoadingIndicator'
import MainContent from './MainContent'
import type { PhotoLibraryIndex } from '../types'

import './Flowtos.scss'
import { Container } from 'react-bootstrap'

const routerBasename = '/flowtos'

const enum LoadingStatus {
    LOADING,
    LOADED,
    ERROR,
}

type LoadingState =
    | {
          status: LoadingStatus.LOADING
      }
    | {
          status: LoadingStatus.LOADED
          photoLibraryIndex: PhotoLibraryIndex
      }
    | {
          status: LoadingStatus.ERROR
          errorMessage: string
      }

type FlowtosProps = {
    photoLibraryEndpoint: string
}

const Flowtos = ({ photoLibraryEndpoint }: FlowtosProps) => {
    const [loadingState, setLoadingState] = useState<LoadingState>({
        status: LoadingStatus.LOADING,
    })

    useEffect(() => {
        fetch(photoLibraryEndpoint + 'index.json')
            .then((response) => response.json())
            .then((photoLibraryIndex) => {
                setLoadingState({
                    status: LoadingStatus.LOADED,
                    photoLibraryIndex: {
                        allPhotos: photoLibraryIndex.allPhotos,
                        sharedPhotosData: photoLibraryIndex.sharedPhotosData,
                        albums: photoLibraryIndex.albums,
                        models: photoLibraryIndex.credits.models,
                    },
                })
            })
            .catch((error) => {
                setLoadingState({
                    status: LoadingStatus.ERROR,
                    errorMessage: error.toString(),
                })
            })
    }, [photoLibraryEndpoint])

    // The router renders nothing outside its basename (e.g. "/" on the dev server)
    if (!window.location.pathname.startsWith(routerBasename)) {
        window.location.replace(routerBasename + '/')
        return null
    }

    const currentYear = new Date().getFullYear()

    const renderMainContent = () => {
        switch (loadingState.status) {
            case LoadingStatus.ERROR:
                return <ErrorMessage />
            case LoadingStatus.LOADED:
                if (loadingState.photoLibraryIndex.allPhotos.length > 0) {
                    return (
                        <MainContent
                            photoLibraryIndex={loadingState.photoLibraryIndex}
                            photoLibraryEndpoint={photoLibraryEndpoint}
                        />
                    )
                } else {
                    return <ErrorMessage />
                }
            default:
                return <LoadingIndicator />
        }
    }

    return (
        <div className='flowtos'>
            <Router basename={routerBasename}>
                <Container>
                    <header className='Flowtos-header mt-5'>
                        <span className='text-muted'>Romain J. Giovanetti</span>
                        <h1 className='mt-2'>Jeu de Lumières</h1>
                    </header>
                    <main>{renderMainContent()}</main>
                    <footer className='mb-5 mt-4 footer'>
                        <Container>
                            <span className='small text-muted'>
                                All images © 2002-{`${currentYear} `}
                                <a href='https://www.giovanetti.fr/'>Romain J. Giovanetti</a>
                                <br />
                                Flowtos by{' '}
                                <a href='https://www.giovanetti.fr/'>Romain J. Giovanetti</a>,{' '}
                                <a
                                    rel='noopener noreferrer'
                                    target='_blank'
                                    href='https://github.com/ganoninc/flowtos'
                                >
                                    fork it on GitHub.
                                </a>
                            </span>
                        </Container>
                    </footer>
                </Container>
            </Router>
        </div>
    )
}

export default Flowtos
