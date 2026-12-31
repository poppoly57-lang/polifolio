import "../styles/WhatsAppShortcut.css"

const whatsappUrl =
    "https://wa.me/256785014673?text=Hello%20Poly%21%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20with%20you."

function WhatsAppShortcut() {
    return (
        <div className="whatsapp-shortcut">
            <span className="whatsapp-shortcut__tooltip" aria-hidden="true">
                Chat with me
            </span>
            <a
                className="whatsapp-shortcut__button"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Poly on WhatsApp"
            >
                <svg
                    className="whatsapp-shortcut__icon"
                    viewBox="0 0 24 24"
                    role="img"
                    aria-hidden="true"
                >
                    <path
                        fill="currentColor"
                        d="M12.04 2a9.73 9.73 0 0 0-8.48 14.53L2.3 22l5.6-1.47A9.74 9.74 0 1 0 12.04 2Zm0 17.82a8.08 8.08 0 0 1-4.12-1.13l-.3-.18-3.32.87.89-3.24-.19-.33A8.11 8.11 0 1 1 12.04 19.82Zm4.45-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"
                    />
                </svg>
            </a>
        </div>
    )
}

export default WhatsAppShortcut
