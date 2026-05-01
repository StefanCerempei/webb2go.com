import React, { useEffect, useRef } from 'react'

const ScrollReveal = ({ children, delayClass = '' }) => {
    const elementRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('in')
                })
            },
            { threshold: 0.08 }
        )
        if (elementRef.current) observer.observe(elementRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={elementRef} className={`rv ${delayClass}`}>
            {children}
        </div>
    )
}

export default ScrollReveal