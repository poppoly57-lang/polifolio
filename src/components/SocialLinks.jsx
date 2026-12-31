import "../styles/SocialLinks.css"

const profiles = [
    { name: "Instagram", url: "https://www.instagram.com/polycarp_prince_olupot?avpt=dWJmMjl1Y2oyNWR4" },
    { name: "Facebook", url: "https://www.facebook.com/share/1ET4BZvGMy/" },
    { name: "TikTok", url: "https://www.tiktok.com/@polyeditz6?_r=1&_t=ZS-9CepytJESgM" },
    { name: "X", url: "https://x.com/PopPoly263877" },
    { name: "LinkedIn", url: "https://ug.linkedin.com/in/polycarp-prince-olupot-0784ba3a3" },
    { name: "Pinterest", url: "https://pin.it/4DT2iTIlo" },
    { name: "GitHub", url: "https://github.com/poppoly57-lang" },
    { name: "Threads", url: "https://www.threads.com/@mightycoder6" },
]

function BrandIcon({ name }) {
    switch (name) {
        case "Instagram":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.8" r="1.25" fill="currentColor" />
                </svg>
            )
        case "Facebook":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
                </svg>
            )
        case "TikTok":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M19.6 7.2a6.8 6.8 0 0 1-4.1-1.4v8.1a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.2a2.6 2.6 0 1 0 1.8 2.5V2.5h3.2c.2 2 1.7 3.7 3.6 4.1v.6Z" />
                </svg>
            )
        case "X":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M18.9 1.2h3.7l-8.1 9.3L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9ZM17.6 20.6h2L6.5 3.3h-2.2l13.3 17.3Z" />
                </svg>
            )
        case "LinkedIn":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.8v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.5V9Z" />
                </svg>
            )
        case "Pinterest":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-4.9 0-2.5-1.8-4.2-4.3-4.2-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.9.8 2.4.1.1.1.3.1.4l-.3 1.1c-.1.4-.3.5-.7.3-1.3-.6-2.1-2.4-2.1-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.4-5.2 6.4-1 0-2-.6-2.3-1.2l-.7 2.7c-.3 1-.9 1.9-1.4 2.6A10 10 0 1 0 12 2Z" />
                </svg>
            )
        case "GitHub":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.6-2.8 5.6-5.4 5.9.4.3.8 1 .8 2v3c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
            )
        case "Threads":
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" d="M18.8 9.2c-.7-3.6-3-5.7-6.7-5.7-4.4 0-7.2 3.3-7.2 8.5 0 5.1 2.7 8.5 7.1 8.5 3.4 0 5.8-2 5.8-5.1 0-2.7-1.8-4.3-4.6-4.3-2.2 0-3.7 1.1-3.7 2.8 0 1.4 1 2.3 2.5 2.3 2.6 0 4.1-2.5 3.7-5.7-.4-3.1-2.4-5.2-5.4-5.2" />
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" d="M13.4 13.1c2.4.1 4.6.8 6.4 2" />
                </svg>
            )
        default:
            return null
    }
}

function SocialLinks({ className = "" }) {
    return (
        <nav className={`social-links ${className}`.trim()} aria-label="Social media profiles">
            {profiles.map(({ name, url }) => (
                <a
                    className="social-links__item"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    key={name}
                >
                    <BrandIcon name={name} />
                </a>
            ))}
        </nav>
    )
}

export default SocialLinks
