import { createRoot } from 'react-dom/client'
import ReactGA from 'react-ga4'
import './styles/custom.scss'
import Flowtos from './app/Flowtos'
import ErrorBoundary from './components/ErrorBoundary'

ReactGA.initialize('G-NKHEEYGE2L')

const photoLibraryEndpoint = import.meta.env.BASE_URL + 'photo-library-ressources/'

const container = document.getElementById('root')
const root = createRoot(container!)
root.render(
    <ErrorBoundary>
        <Flowtos photoLibraryEndpoint={photoLibraryEndpoint} />
    </ErrorBoundary>,
)
