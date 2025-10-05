"use client"

import { useRef, useEffect } from "react"
import { useLenis } from "lenis/react"

// Linear interpolation function (lerp)
// This helps create smooth movement between two values
// It moves a value gradually from 'start' to 'end' by a 'factor' (0–1)
const lerp = (start, end, factor) => start + (end - start) * factor

const ParallaxImage = ({ src, alt = "" }) => {
    const imageRef = useRef(null)
    const bounds = useRef(null)
    const currentTranslateY = useRef(0)
    const targetTranslateY = useRef(0)
    const refId = useRef(null)

    useEffect(() => {
        const updateBounds = () => {
            if (imageRef.current) {
                const rect = imageRef.current.getBoundingClientRect()
                bounds.current = {
                    top: rect.top + window.scrollY, //distance from the top of the viewport
                    bottom: rect.bottom + window.scrollY //distance from the bottom
                }
            }
        }
        updateBounds()
        window.addEventListener("resize", updateBounds)

        const animate = () => {
            if (imageRef.current) {
                currentTranslateY.current = lerp(
                    currentTranslateY.current,
                    targetTranslateY.current,
                    0.1
                );

                if (Math.abs(currentTranslateY.current - targetTranslateY.current) > 0.01) {
                    imageRef.current.style.transform = `translateY(${currentTranslateY.current}px) scale(1.25)`
                }
            }
            refId.current = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            window.removeEventListener("resize", updateBounds);
            if (refId.current) {
                cancelAnimationFrame(refId.current)
            }
        }
    }, [])

    useLenis(({ scroll }) => {
        if (!bounds.current) return

        const relativeScroll = scroll - bounds.current.top;
        targetTranslateY.current = relativeScroll * 0.2;
    })

    return (
        <img
            ref={imageRef}
            src={src}
            alt={alt}
            className="w-full h-auto object-cover will-change-transform"
            style={{ transform: "translateY(0) scaleY(1.25)" }}
        />

    )
}

export default ParallaxImage
