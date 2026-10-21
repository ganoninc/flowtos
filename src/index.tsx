import { createRoot } from 'react-dom/client'
import ReactGA from 'react-ga4'
import './custom.scss'
import './index.css'
import Flowtos from './Flowtos'

ReactGA.initialize('G-NKHEEYGE2L')

const photoLibraryEndpoint = import.meta.env.BASE_URL + 'photo-library-ressources/'

const container = document.getElementById('root')
const root = createRoot(container!)
root.render(<Flowtos photoLibraryEndpoint={photoLibraryEndpoint} />)
