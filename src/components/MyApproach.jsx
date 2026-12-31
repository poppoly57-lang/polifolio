import "../styles/MyApproach.css"

function MyApproach() {
    return (
        <section
            className="my-approach-section"
            aria-labelledby="my-approach-title"
        >
            <div className="my-approach-header" data-scroll-reveal-stagger>
                <p className="my-approach-label" data-scroll-reveal>MY APPROACH</p>
                <div className="my-approach-content" data-scroll-reveal>
                    <h2 id="my-approach-title">Good work starts with a good idea.</h2>
                    <p>
                        I enjoy taking ideas from the first thought and turning them into something real. Whether I’m
                        building a website, doing graphic design, creating content or editing a video, I focus on keeping things simple,
                        purposeful and visually strong.
                    </p>
                </div>
            </div>
          
            <div className="my-approach-steps" data-scroll-reveal-stagger>
                <article className="my-approach-step" data-scroll-reveal>
                    <p className="my-approach-step-number" aria-hidden="true">01</p>
                    <h3 className="my-approach-title">THINK</h3>
                    <p className="my-approach-description">
                        Understand the idea, the goal and what the work needs to achieve.
                    </p>
                </article>
                <article className="my-approach-step" data-scroll-reveal>
                    <p className="my-approach-step-number" aria-hidden="true">02</p>
                    <h3 className="my-approach-title">CREATE</h3>
                    <p className="my-approach-description">
                        Take the idea and turn it into something clear, useful and visually engaging.
                    </p>
                </article>
                <article className="my-approach-step" data-scroll-reveal>
                    <p className="my-approach-step-number" aria-hidden="true">03</p>
                    <h3 className="my-approach-title">REFINE</h3>
                    <p className="my-approach-description">
                        Pay attention to the details and keep improving until the final result feels right.
                    </p>
                </article>
            </div>
        </section>
    )
}

export default MyApproach
