import { useLayoutEffect } from "react"

function useScrollReveal(pathname) {
    useLayoutEffect(() => {
        if (!("IntersectionObserver" in window)) return undefined

        const targets = document.querySelectorAll("[data-scroll-reveal]:not(.scroll-reveal--visible)")
        if (!targets.length) return undefined

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("scroll-reveal--visible")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
        )

        document.documentElement.classList.add("scroll-reveal-enabled")
        targets.forEach((target) => observer.observe(target))

        return () => observer.disconnect()
    }, [pathname])
}

export default useScrollReveal
