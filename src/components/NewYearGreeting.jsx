import { useEffect, useState } from "react"
import "../styles/NewYearGreeting.css"

const TIME_ZONE = "Africa/Kampala"
const DISMISSED_KEY = "polifolio-new-year-2027-dismissed"
const KAMPALA_DATE_TIME = new Intl.DateTimeFormat("en", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
})

function getKampalaDateParts(date) {
    return KAMPALA_DATE_TIME.formatToParts(date).reduce((parts, part) => {
        if (part.type !== "literal") {
            parts[part.type] = part.value
        }
        return parts
    }, {})
}

function millisecondsUntilKampalaMidnight(date, parts) {
    const elapsedToday = (
        (Number(parts.hour) * 60 + Number(parts.minute)) * 60
        + Number(parts.second)
    ) * 1000 + date.getMilliseconds()

    return Math.max(1, 24 * 60 * 60 * 1000 - elapsedToday)
}

function NewYearGreeting() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        let midnightTimeout

        function updateVisibility() {
            const now = new Date()
            const dateParts = getKampalaDateParts(now)
            let wasDismissed = false

            try {
                wasDismissed = window.localStorage.getItem(DISMISSED_KEY) === "true"
            } catch (error) {
                console.error("Unable to read the New Year greeting dismissal state.", error)
            }

            setIsVisible(
                dateParts.year === "2027"
                && dateParts.month === "01"
                && dateParts.day === "01"
                && !wasDismissed
            )

            midnightTimeout = window.setTimeout(
                updateVisibility,
                millisecondsUntilKampalaMidnight(now, dateParts)
            )
        }

        updateVisibility()

        return () => window.clearTimeout(midnightTimeout)
    }, [])

    function dismissGreeting() {
        try {
            window.localStorage.setItem(DISMISSED_KEY, "true")
        } catch (error) {
            console.error("Unable to save the New Year greeting dismissal state.", error)
            return
        }

        setIsVisible(false)
    }

    if (!isVisible) {
        return null
    }

    return (
        <aside className="new-year-greeting" aria-labelledby="new-year-greeting-title">
            <div className="new-year-greeting__message">
                <h2 id="new-year-greeting-title">Happy New Year 2027! 🎉</h2>
                <p className="new-year-greeting__lead">Polycarp wishes you all a Happy New Year!</p>
                <p className="new-year-greeting__supporting">
                    May this year bring you growth, creativity, new opportunities and beautiful memories.
                </p>
            </div>
            <button
                className="new-year-greeting__close"
                type="button"
                aria-label="Dismiss New Year greeting"
                onClick={dismissGreeting}
            >
                <span aria-hidden="true">×</span>
            </button>
        </aside>
    )
}

export default NewYearGreeting
