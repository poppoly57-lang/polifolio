import "../styles/Navigation.css"
import { NavLink } from "react-router-dom"
import { useEffect, useRef, useState } from "react"

function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const navigationRef = useRef(null)

    useEffect(() => {
        const updateScrollState = () => setIsScrolled(window.scrollY > 12)

        updateScrollState()
        window.addEventListener("scroll", updateScrollState, { passive: true })

        return () => window.removeEventListener("scroll", updateScrollState)
    }, [])

    useEffect(() => {
        if (!isMenuOpen) return undefined

        const handleKeyDown = (event) => {
            if (event.key === "Escape") setIsMenuOpen(false)
        }

        const handlePointerDown = (event) => {
            if (!navigationRef.current?.contains(event.target)) setIsMenuOpen(false)
        }

        document.addEventListener("keydown", handleKeyDown)
        document.addEventListener("pointerdown", handlePointerDown)

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
            document.removeEventListener("pointerdown", handlePointerDown)
        }
    }, [isMenuOpen])

    const closeMenu = () => setIsMenuOpen(false)

    return (
        <>
            <div className="navigation-spacer" aria-hidden="true" />
            <nav
                className={`navigation${isScrolled ? " navigation--scrolled" : ""}`}
                ref={navigationRef}
                aria-label="Primary navigation"
            >
                <div className="navigation__inner">
                    <NavLink className="navigation__brand" to="/" onClick={closeMenu}>
                        POLYFOLIO
                    </NavLink>
                    <button
                        className={`navigation__toggle${isMenuOpen ? " navigation__toggle--open" : ""}`}
                        type="button"
                        aria-expanded={isMenuOpen}
                        aria-controls="primary-navigation"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                    <ul
                        className={`nav-links${isMenuOpen ? " nav-links--open" : ""}`}
                        id="primary-navigation"
                    >
                        <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
                        <li><NavLink to="/about-b" onClick={closeMenu}>About</NavLink></li>
                        <li><NavLink to="/projects" onClick={closeMenu}>Projects</NavLink></li>
                        <li><NavLink to="/contact" onClick={closeMenu}>Get In Touch</NavLink></li>
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default Navigation