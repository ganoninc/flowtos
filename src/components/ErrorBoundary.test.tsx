import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

const ThrowingChild = () => {
    throw new Error('boom')
}

describe('ErrorBoundary', () => {
    let consoleError: ReturnType<typeof vi.spyOn>

    beforeEach(() => {
        consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    })

    afterEach(() => {
        cleanup()
        consoleError.mockRestore()
    })

    it('renders its children when nothing throws', () => {
        render(
            <ErrorBoundary>
                <p>All good</p>
            </ErrorBoundary>,
        )

        expect(screen.getByText('All good')).toBeInTheDocument()
    })

    it('renders the default fallback when a child throws', () => {
        render(
            <ErrorBoundary>
                <ThrowingChild />
            </ErrorBoundary>,
        )

        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /reload/i })).toBeInTheDocument()
    })

    it('renders a custom fallback when provided', () => {
        render(
            <ErrorBoundary fallback={<p>Custom fallback</p>}>
                <ThrowingChild />
            </ErrorBoundary>,
        )

        expect(screen.getByText('Custom fallback')).toBeInTheDocument()
    })

    it('clears the error when remounted with a new key', () => {
        const { rerender } = render(
            <ErrorBoundary key='a'>
                <ThrowingChild />
            </ErrorBoundary>,
        )
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()

        rerender(
            <ErrorBoundary key='b'>
                <p>Recovered</p>
            </ErrorBoundary>,
        )

        expect(screen.getByText('Recovered')).toBeInTheDocument()
    })
})
