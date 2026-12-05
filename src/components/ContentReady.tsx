import { ReactNode, useLayoutEffect, useRef } from 'react'

type ContentReadyProps = {
    onReady: (node: HTMLDivElement) => void
    children: ReactNode
}

const ContentReady = ({ onReady, children }: ContentReadyProps) => {
    const contentRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        if (contentRef.current !== null) {
            onReady(contentRef.current)
        }
    }, [onReady])

    return <div ref={contentRef}>{children}</div>
}

export default ContentReady
