import moleculeImage from "../assets/molecule-restaurant-site.png"
import juiceImage from "../assets/juice-corner-site.png"
import academyImage from "../assets/science-scholar-academy-site.png"
import andromedaImage from "../assets/andromeda-logo.png"
import nileTreatzImage from "../assets/fish-grain-plate-D7v-l3jm.jpg"
import millisBeautyImage from "../assets/beauty-hero-products-GaX5K4t_.jpg"
import "../styles/Projects.css"

const projects = [
    {
        name: "Molecule Restaurant",
        category: "Restaurant Website",
        description: "A professionally designed restaurant website focused on presenting the restaurant's identity, menu and customer experience.",
        technologies: ["React", "JavaScript", "CSS"],
        image: moleculeImage,
        imageAlt: "Molecule Restaurant website screenshot",
        url: "https://moleculerestaurant.poppoly57.workers.dev",
        status: "LIVE",
    },
    {
        name: "Juice Corner",
        category: "E-commerce Website",
        description: "A fresh, user-friendly juice shop website designed to showcase products and support the shopping experience.",
        technologies: ["React", "JavaScript", "CSS"],
        image: juiceImage,
        imageAlt: "Juice Corner website screenshot",
        url: "https://juice-corner.poppoly57.workers.dev",
        status: "LIVE",
    },
    {
        name: "Science Scholar Academy",
        category: "Educational Platform",
        description: "An educational website designed to present academic subjects and learning resources in an accessible, organized way.",
        technologies: [],
        image: academyImage,
        imageAlt: "Science Scholar Academy website screenshot",
        url: "https://science-scholar-academy.poppoly57.workers.dev/",
        status: "LIVE",
    },
    {
        name: "Andromeda FX Academy",
        category: "Foreign Exchange Academy",
        description: "An academy website concept centered on foreign-exchange learning.",
        technologies: [],
        image: andromedaImage,
        imageAlt: "Andromeda FX Academy logo",
        imageFit: "contain",
        url: "https://adromeda-fx.netlify.app/",
        status: "LIVE",
    },
    {
        name: "Nile Treatz UG",
        category: "Restaurant Website",
        description: "A restaurant website concept for Nile Treatz on Ntinda-Kyambogo Road in Kampala.",
        technologies: [],
        image: nileTreatzImage,
        imageAlt: "Grilled fish served with sides at Nile Treatz",
        url: "https://nile-treatz-ug.netlify.app/",
        status: "LIVE",
    },
    {
        name: "Millis Beauty",
        category: "Beauty Shop",
        description: "A beauty-shop website concept presenting the shop and its online storefront.",
        technologies: [],
        image: millisBeautyImage,
        imageAlt: "Beauty products displayed for Millis Beauty",
        url: "https://millis-beaty.netlify.app/",
        status: "LIVE",
    },
]

function ProjectCard({ project, index }) {
    return (
        <article className="project-card" data-scroll-reveal>
            {project.image && (
                <a className="project-card__image-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} website`}>
                    <div className={`project-card__image-frame${project.imageFit === "contain" ? " project-card__image-frame--contain" : ""}`}>
                        <img src={project.image} alt={project.imageAlt} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                    </div>
                </a>
            )}
            <div className="project-card__content">
                <p className="project-card__category">{String(index + 1).padStart(2, "0")} / {project.category}</p>
                <h2>{project.name}</h2>
                <p className="project-card__description">{project.description}</p>
                {project.technologies.length > 0 && (
                    <ul className="project-card__technologies" aria-label={`${project.name} technologies`}>
                        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                )}
                <a className="project-card__link" href={project.url} target="_blank" rel="noopener noreferrer">
                    View Live Site <span aria-hidden="true">↗</span>
                </a>
            </div>
        </article>
    )
}

export default function Projects() {
    return (
            <main className="projects-page">
                <header className="projects-intro" data-scroll-reveal>
                    <p className="projects-intro__label">01 / Selected work</p>
                    <h1 id="projects-page-title">Featured projects.</h1>
                    <p className="projects-intro__description">
                        A selection of websites and digital experiences I&apos;ve designed and built.
                    </p>
                </header>
                <section className="projects-grid" aria-labelledby="projects-page-title" data-scroll-reveal-stagger>
                    {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
                </section>
            </main>
    )
}
