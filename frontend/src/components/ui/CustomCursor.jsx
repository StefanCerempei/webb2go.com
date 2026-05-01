import React, { useEffect, useRef } from 'react'

const CustomCursor = () => {
    const cursorRef = useRef({ x: 0, y: 0 })
    const requestRef = useRef()
    const cursorPos = useRef({ x: 0, y: 0 })
    const cursor2Pos = useRef({ x: 0, y: 0 })
    const curElement = useRef(null)
    const cur2Element = useRef(null)

    useEffect(() => {
        curElement.current = document.getElementById('cur')
        cur2Element.current = document.getElementById('cur2')

        const onMouseMove = (e) => {
            cursorRef.current = { x: e.clientX, y: e.clientY }
            if (curElement.current) {
                curElement.current.style.left = cursorRef.current.x + 'px'
                curElement.current.style.top = cursorRef.current.y + 'px'
            }
        }

        const animateCursor = () => {
            cursor2Pos.current.x += (cursorRef.current.x - cursor2Pos.current.x) * 0.12
            cursor2Pos.current.y += (cursorRef.current.y - cursor2Pos.current.y) * 0.12
            if (cur2Element.current) {
                cur2Element.current.style.left = cursor2Pos.current.x + 'px'
                cur2Element.current.style.top = cursor2Pos.current.y + 'px'
            }
            requestRef.current = requestAnimationFrame(animateCursor)
        }

        window.addEventListener('mousemove', onMouseMove)
        requestRef.current = requestAnimationFrame(animateCursor)

        return () => {
            window.removeEventListener('mousemove', onMouseMove)
            if (requestRef.current) cancelAnimationFrame(requestRef.current)
        }
    }, [])

    if (window.innerWidth <= 600) return null

    return (
        <>
            <div id="cur"></div>
            <div id="cur2"></div>
        </>
    )
}

export default CustomCursor