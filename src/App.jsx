import Home from './pages/Home'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useScrollReveal from "./hooks/useScrollReveal"
import "./styles/ScrollReveal.css"
import "./styles/PageTransitions.css"
import About from "./pages/About"
import ContactPage from "./pages/ContactPage"
import Navigation from "./components/Navigation"
import Footer from "./components/Footer"
import Projects from "./pages/Projects"
import PolyAssistant from "./components/PolyAssistant"
import WhatsAppShortcut from "./components/WhatsAppShortcut"

const routeExitDuration = 150

export default function App() {
    const location = useLocation()
    const { pathname } = location
    const [renderedLocation, setRenderedLocation] = useState(location)
    const [transitionPhase, setTransitionPhase] = useState("entered")
    const exitTimer = useRef(null)

    useScrollReveal(renderedLocation.pathname)

    useLayoutEffect(() => {
        if (location.key === renderedLocation.key) return undefined

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.scrollTo(0, 0)
            setRenderedLocation(location)
            setTransitionPhase("entered")
            return undefined
        }

        setTransitionPhase("exiting")
        exitTimer.current = window.setTimeout(() => {
            window.scrollTo(0, 0)
            setRenderedLocation(location)
            setTransitionPhase("entering")
        }, routeExitDuration)

        return () => window.clearTimeout(exitTimer.current)
    }, [location, renderedLocation.key])

    useLayoutEffect(() => {
        if (transitionPhase !== "entering") return undefined

        const frame = window.requestAnimationFrame(() => setTransitionPhase("entered"))
        return () => window.cancelAnimationFrame(frame)
    }, [transitionPhase])

    useEffect(() => {
        const pageMetadata = {
            '/': {
                title: 'Polycarp Prince Olupot | Web, Content & Video',
                description: 'Polycarp Prince Olupot creates websites, visual content, and video edits from Kampala, Uganda.',
            },
            '/about-b': {
                title: 'About | Polycarp Prince Olupot',
                description: 'Learn about Polycarp Prince Olupot, a creative working in web development, graphic design, content creation, and video editing in Kampala, Uganda.',
            },
            '/projects': {
                title: 'Projects | Polycarp Prince Olupot',
                description: 'Explore selected website and creative projects by Polycarp Prince Olupot.',
            },
            '/contact': {
                title: 'Get in Touch | Polycarp Prince Olupot',
                description: 'Contact Polycarp Prince Olupot about web development, content creation, video editing, or a creative collaboration.',
            },
        }
        const metadata = pageMetadata[pathname] || pageMetadata['/']
        document.title = metadata.title
        document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
        document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
        document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
    }, [pathname])

    return(
       <>
       <Navigation />
       <div className={`page-transition page-transition--${transitionPhase}`}>
            <Routes location={renderedLocation}>
                <Route path="/" element={<Home />} />
                <Route path="/about-b" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<ContactPage />} />
            </Routes>
       </div>
       <Footer />
       <PolyAssistant />
        <WhatsAppShortcut />
       </>
        
        
        
    )
}