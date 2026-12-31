import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import "../styles/PolyAssistant.css"

const welcomeMessage = {
    id: "welcome",
    sender: "assistant",
    text: "Hi, I’m Poly. I can tell you about the kind of work Poly does, selected projects, tools or the best way to get in touch.",
    quickReplies: [
        "What services do you offer?",
        "Show me your projects",
        "I need a website",
        "How can I get in touch?",
    ],
}

const fallbackMessage =
    "I don’t have verified information about that, so I can’t confirm it here. You can use the Contact page to ask Poly directly."

function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
}

function getPolyResponse(message) {
    const text = normalizeText(message)

    if (
        text.includes("contact") ||
        text.includes("get in touch") ||
        text.includes("reach") ||
        text.includes("email") ||
        text.includes("phone") ||
        text.includes("whatsapp") ||
        text.includes("social")
    ) {
        return {
            text: "The Contact page is the best place to start a project conversation. It has the existing inquiry form and general details about where Poly is based and what kind of work is available.",
            quickReplies: ["I need a website", "Show me your projects"],
            contactLink: true,
        }
    }

    if (
        text.includes("available") ||
        text.includes("availability") ||
        text.includes("collaboration") ||
        text.includes("hire") ||
        text.includes("new project") ||
        text.includes("work with")
    ) {
        return {
            text: "Poly is open to new projects and collaborations. If you have a project in mind, the Contact page is where you can share the idea and your requirements.",
            quickReplies: ["I need a website", "How can I get in touch?"],
            contactLink: true,
        }
    }

    if (
        text.includes("where") ||
        text.includes("location") ||
        text.includes("based") ||
        text.includes("kampala")
    ) {
        return {
            text: "Poly is based in Kampala, Uganda.",
            quickReplies: ["What services do you offer?", "How can I get in touch?"],
        }
    }

    if (
        text.includes("approach") ||
        text.includes("process") ||
        text.includes("how do you work")
    ) {
        return {
            text: "The approach is quite straightforward: understand the idea and the people it is for, create a clear direction, and refine the details until the work feels useful and complete.",
            quickReplies: ["I need a website", "Show me your projects"],
        }
    }

    if (
        text.includes("technology") ||
        text.includes("technologies") ||
        text.includes("skill") ||
        text.includes("tools") ||
        text.includes("software") ||
        text.includes("react") ||
        text.includes("javascript")
    ) {
        return {
            text: "The web skills listed are HTML and CSS, JavaScript, React, responsive web design and UI development. For video, Poly uses CapCut, Adobe Premiere Pro and Adobe After Effects; graphic design includes Photoshop, Illustrator, InDesign and Canva.",
            quickReplies: ["I need a website", "Show me your projects"],
        }
    }

    if (
        text.includes("project") ||
        text.includes("projects") ||
        text.includes("show me") ||
        text.includes("portfolio")
    ) {
        return {
            text: "There are four selected projects. Molecule Restaurant is a polished restaurant website, Juice Corner is an e-commerce experience, My Portfolio brings Poly’s web and creative work together, and Science Scholar Academy presents an educational website.",
            quickReplies: ["I need a website", "How can I get in touch?"],
            projectLinks: [
                {
                    label: "Molecule Restaurant",
                    href: "https://moleculerestaurant.poppoly57.workers.dev",
                },
                {
                    label: "Juice Corner",
                    href: "https://juice-corner.poppoly57.workers.dev",
                },
                {
                    label: "My Portfolio",
                    href: "https://polifolio.poppoly57.workers.dev",
                },
                {
                    label: "Science Scholar Academy",
                    href: "https://science-scholar-academy.poppoly57.workers.dev/",
                },
            ],
        }
    }

    if (
        text.includes("website") ||
        text.includes("web design") ||
        text.includes("web development") ||
        text.includes("site")
    ) {
        return {
            text: "Web development is one of Poly’s main areas of work. What kind of website do you have in mind—something for a business, a shop, an educational project or another idea?",
            quickReplies: ["Show me your projects", "How can I get in touch?"],
            contactLink: true,
        }
    }

    if (
        text.includes("video") ||
        text.includes("editing") ||
        text.includes("promotion") ||
        text.includes("promotional")
    ) {
        return {
            text: "Poly works on video editing for stories, social content and promotion. What kind of video are you looking to create?",
            quickReplies: ["What tools do you use?", "How can I get in touch?"],
            contactLink: true,
        }
    }

    if (
        text.includes("content") ||
        text.includes("social media") ||
        text.includes("visual")
    ) {
        return {
            text: "Poly also creates visual content shaped around a message and audience. What topic or platform would the content be for?",
            quickReplies: ["Show me your projects", "How can I get in touch?"],
            contactLink: true,
        }
    }

    if (
        text.includes("graphic") ||
        text.includes("branding") ||
        text.includes("design")
    ) {
        return {
            text: "Graphic design is part of Poly’s work, including visual identity and creative content. What kind of design project are you considering?",
            quickReplies: ["Show me your projects", "How can I get in touch?"],
            contactLink: true,
        }
    }

    if (
        text.includes("service") ||
        text.includes("services") ||
        text.includes("offer") ||
        text.includes("do")
    ) {
        return {
            text: "Poly brings Web Development, Content Creation, Video Editing and Graphic Design together. Which of those is most relevant to what you want to make?",
            quickReplies: ["I need a website", "Show me your projects"],
        }
    }

    return {
        text: fallbackMessage,
        quickReplies: ["How can I get in touch?", "What services do you offer?"],
        contactLink: true,
    }
}

function PolyAssistant() {
    const [isOpen, setIsOpen] = useState(false)
    const [draft, setDraft] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [messages, setMessages] = useState([welcomeMessage])
    const conversationRef = useRef(null)
    const launcherRef = useRef(null)
    const responseTimerRef = useRef(null)

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape" && isOpen) {
                setMenuOpen(false)
                setIsOpen(false)
                launcherRef.current?.focus()
            }
        }

        document.addEventListener("keydown", handleEscape)
        return () => document.removeEventListener("keydown", handleEscape)
    }, [isOpen])

    useEffect(() => {
        return () => {
            if (responseTimerRef.current) {
                window.clearTimeout(responseTimerRef.current)
            }
        }
    }, [])

    useEffect(() => {
        if (conversationRef.current) {
            conversationRef.current.scrollTop = conversationRef.current.scrollHeight
        }
    }, [messages, isTyping, isOpen])

    const clearPendingResponse = () => {
        if (responseTimerRef.current) {
            window.clearTimeout(responseTimerRef.current)
            responseTimerRef.current = null
        }
        setIsTyping(false)
    }

    const submitMessage = (text) => {
        const trimmedText = text.trim()
        if (!trimmedText || isTyping) return

        clearPendingResponse()
        setMenuOpen(false)

        const visitorId = `visitor-${Date.now()}`
        setMessages((currentMessages) => [
            ...currentMessages,
            { id: visitorId, sender: "visitor", text: trimmedText },
        ])
        setDraft("")
        setIsTyping(true)

        responseTimerRef.current = window.setTimeout(() => {
            const response = getPolyResponse(trimmedText)
            setMessages((currentMessages) => [
                ...currentMessages,
                {
                    id: `poly-${Date.now()}`,
                    sender: "assistant",
                    text: response.text,
                    quickReplies: response.quickReplies,
                    projectLinks: response.projectLinks,
                    contactLink: response.contactLink,
                },
            ])
            setIsTyping(false)
            responseTimerRef.current = null
        }, 650)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        submitMessage(draft)
    }

    const handleDraftKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault()
            submitMessage(draft)
        }
    }

    const closePanel = () => {
        setMenuOpen(false)
        setIsOpen(false)
        launcherRef.current?.focus()
    }

    const resetConversation = () => {
        clearPendingResponse()
        setMenuOpen(false)
        setDraft("")
        setMessages([{ ...welcomeMessage }])
    }

    return (
        <aside className="poly-assistant" aria-label="Poly portfolio assistant">
            {isOpen && (
                <section
                    className="poly-assistant__panel"
                    id="poly-assistant-panel"
                    role="dialog"
                    aria-label="Chat with Poly"
                    aria-modal="false"
                >
                    <header className="poly-assistant__header">
                        <div className="poly-assistant__identity">
                            <span className="poly-assistant__identity-mark" aria-hidden="true">P.</span>
                            <div className="poly-assistant__identity-copy">
                                <p className="poly-assistant__name">Poly</p>
                                <p className="poly-assistant__role">
                                    <span className="poly-assistant__online" aria-label="Online" />
                                    Portfolio assistant
                                </p>
                            </div>
                        </div>

                        <div className="poly-assistant__header-controls">
                            <button
                                className="poly-assistant__icon-button"
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Minimise chat"
                                title="Minimise"
                            >
                                <span aria-hidden="true">−</span>
                            </button>
                            <button
                                className="poly-assistant__icon-button"
                                type="button"
                                onClick={closePanel}
                                aria-label="Close chat"
                                title="Close"
                            >
                                <span aria-hidden="true">×</span>
                            </button>
                            <div className="poly-assistant__menu">
                                <button
                                    className="poly-assistant__icon-button"
                                    type="button"
                                    aria-label="Open chat options"
                                    aria-expanded={menuOpen}
                                    aria-controls="poly-assistant-menu"
                                    onClick={() => setMenuOpen((currentState) => !currentState)}
                                >
                                    <span aria-hidden="true">•••</span>
                                </button>
                                {menuOpen && (
                                    <div
                                        className="poly-assistant__menu-panel"
                                        id="poly-assistant-menu"
                                    >
                                        <button type="button" onClick={resetConversation}>
                                            Clear chat
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </header>

                    <div
                        className="poly-assistant__conversation"
                        ref={conversationRef}
                        role="log"
                        aria-live="polite"
                        aria-relevant="additions"
                    >
                        {messages.map((message) => (
                            <div
                                className={`poly-assistant__message-row poly-assistant__message-row--${message.sender}`}
                                key={message.id}
                            >
                                {message.sender === "assistant" && (
                                    <span className="poly-assistant__bubble-avatar" aria-hidden="true">P.</span>
                                )}
                                <div className="poly-assistant__message-column">
                                    <div
                                        className={`poly-assistant__message poly-assistant__message--${message.sender}`}
                                    >
                                        {message.text}
                                    </div>

                                    {message.projectLinks && (
                                        <div className="poly-assistant__project-links">
                                            {message.projectLinks.map((project) => (
                                                <a
                                                    href={project.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    key={project.href}
                                                >
                                                    {project.label} <span aria-hidden="true">↗</span>
                                                </a>
                                            ))}
                                        </div>
                                    )}

                                    {message.contactLink && (
                                        <Link
                                            className="poly-assistant__contact-link"
                                            to="/contact"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Contact Poly <span aria-hidden="true">↗</span>
                                        </Link>
                                    )}

                                    {message.quickReplies && !isTyping && (
                                        <div
                                            className="poly-assistant__quick-replies"
                                            aria-label="Suggested replies"
                                        >
                                            {message.quickReplies.map((reply) => (
                                                <button
                                                    type="button"
                                                    key={reply}
                                                    onClick={() => submitMessage(reply)}
                                                >
                                                    {reply}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="poly-assistant__message-row poly-assistant__message-row--assistant">
                                <span className="poly-assistant__bubble-avatar" aria-hidden="true">P.</span>
                                <div
                                    className="poly-assistant__typing"
                                    role="status"
                                    aria-label="Poly is responding"
                                >
                                    <span />
                                    <span />
                                    <span />
                                </div>
                            </div>
                        )}
                    </div>

                    <form className="poly-assistant__composer" onSubmit={handleSubmit}>
                        <label className="poly-assistant__sr-only" htmlFor="poly-assistant-message">
                            Message Poly
                        </label>
                        <textarea
                            id="poly-assistant-message"
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={handleDraftKeyDown}
                            placeholder="Ask about Poly..."
                            rows="2"
                            disabled={isTyping}
                        />
                        <button type="submit" disabled={!draft.trim() || isTyping}>
                            Send
                        </button>
                    </form>
                </section>
            )}

            <div className="poly-assistant__launcher-wrap">
                <span className="poly-assistant__tooltip" aria-hidden="true">
                    Chat with Poly
                </span>
                <button
                    className="poly-assistant__launcher"
                    type="button"
                    ref={launcherRef}
                    onClick={() => setIsOpen((currentState) => !currentState)}
                    aria-expanded={isOpen}
                    aria-controls="poly-assistant-panel"
                    aria-label={isOpen ? "Minimise Poly assistant" : "Chat with Poly"}
                >
                    <span aria-hidden="true">P.</span>
                    <span className="poly-assistant__launcher-accent" aria-hidden="true" />
                </button>
            </div>
        </aside>
    )
}

export default PolyAssistant
