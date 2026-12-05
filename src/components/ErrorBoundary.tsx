import { Component, type ErrorInfo, type ReactNode } from 'react'
import Button from 'react-bootstrap/Button'

type ErrorBoundaryProps = {
    children: ReactNode
    fallback?: ReactNode
}

type ErrorBoundaryState = {
    hasError: boolean
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = { hasError: false }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true }
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error rendered inside an error boundary', error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            return (
                this.props.fallback ?? (
                    <div className='mb-4'>
                        <p>Something went wrong while displaying this page.</p>
                        <Button variant='primary' onClick={() => window.location.reload()}>
                            Reload
                        </Button>
                    </div>
                )
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
