import "./Projects.css";
import halftimeCover from "../../assets/projects/halftime.webp";
import halftime from "../../assets/projects/halftime-builder.webp";
import october from "../../assets/projects/october.webp";
import ourDoor from "../../assets/projects/our-door.webp";
import bracket from "../../assets/projects/bracket.webp";
import weather from "../../assets/projects/volunteer-weather.webp";
import catwalk from "../../assets/projects/catwalk.webp";
import okcCourt from "../../assets/projects/okc-shot-prediction.webp";

const featured = [
    {
        id: "halftime-blueprint",
        title: "The Halftime Blueprint",
        category: "Latest project",
        description: "An independent project exploring what Jay-Z might perform at the upcoming Super Bowl halftime show. I used his concert setlists to rank possible songs and explore recorded mixes and guest appearances. Visitors can see how the rankings work and build their own set.",
        cover: { src: halftimeCover, alt: "The Halftime Blueprint home screen with SoFi Stadium at night" },
        image: { src: halftime, alt: "My Halftime Set builder with panels for arranging a set and browsing songs and mixes" },
        technologies: ["Python", "pandas", "React"],
        links: [["Open live project", "https://superbowl-project-2026.vercel.app/"]],
    },
    {
        id: "october-shift",
        title: "October Shift",
        category: "Baseball analytics",
        description: "I built a dashboard that compares all 30 MLB teams by offense, pitching, and recent form. It includes team profiles and a preserved 2026 regular-season snapshot.",
        image: { src: october, alt: "October Shift dashboard comparing MLB postseason contenders" },
        technologies: ["Python", "Streamlit", "Statcast"],
        links: [
            ["View dashboard", "https://october-shift.streamlit.app/"],
            ["Source code", "https://github.com/Andreachurchwell/2026-mlb-prediction"],
        ],
    },
    {
        id: "our-door",
        title: "Our Door",
        category: "AI learning platform",
        description: "My team built a study tool that offers hints, curriculum references, and next steps. Instructors get anonymous insights into where students are getting stuck.",
        image: { src: ourDoor, alt: "Our Door student chat with sample questions and controls for hints, references, and next steps" },
        technologies: ["React", "FastAPI", "ChromaDB", "OpenAI"],
        links: [
            ["Open app", "https://ourdoor.sampom.me"],
            ["Source code", "https://github.com/SamPomeroy/our-door"],
        ],
    },
    {
        id: "bracket-breakdown",
        title: "Andrea’s Bracket Breakdown",
        category: "March Madness simulator",
        description: "I used feature engineering and logistic regression to estimate matchup probabilities, then ran 1,000 Monte Carlo simulations of the NCAA tournament to explore upsets and bracket outcomes.",
        image: { src: bracket, alt: "Andrea’s Bracket Breakdown simulator interface" },
        technologies: ["Python", "Streamlit", "Monte Carlo simulation"],
        links: [
            ["Try the simulator", "https://march-madness-bracket-simulator-aagsrgemhfrs8ibkjjqcme.streamlit.app/"],
            ["Source code", "https://github.com/Andreachurchwell/march-madness-bracket-simulator"],
        ],
    },
];

const additional = [
    {
        id: "nba-fatigue",
        title: "NBA Fatigue Study",
        category: "Sports data analysis",
        description: "I compared Oklahoma City’s rate of playing four games in six days with the NBA average from 2014–15 through 2023–24, normalized to 82 games. I also compared back-to-backs and discussed how travel can add to a crowded schedule.",
        image: { src: `${import.meta.env.BASE_URL}nba-fatigue-chart.png.png`, alt: "Four-games-in-six-days stretches by season, comparing Oklahoma City and the NBA average from 2014 to 2023" },
        status: "Private repository.",
        technologies: ["Python", "pandas", "Matplotlib"],
    },
    {
        id: "okc-shot-prediction",
        title: "OKC Shot Prediction",
        category: "Analyst take-home",
        description: "For a separate take-home project, I used provided player-tracking data to estimate the probability that a basketball shot would go in.",
        image: { src: okcCourt, alt: "Basketball half-court map showing where the model overpredicted or underpredicted shot makes" },
        status: "Private repository.",
        technologies: ["Python"],
        links: [["View project write-up", `${import.meta.env.BASE_URL}OKC-Shot-Prediction-Writeup.pdf`]],
    },
    {
        id: "volunteer-weather",
        title: "Volunteer Weather",
        category: "Desktop dashboard",
        description: "I built a weather dashboard with forecasts, radar animations, and a hometown temperature model. I was selected to present the interface at graduation.",
        image: { src: weather, alt: "Volunteer Weather desktop dashboard" },
        technologies: ["Python", "Tkinter", "OpenWeather API"],
        links: [["Source code", "https://github.com/Andreachurchwell/TPS_Capstone2025"]],
    },
    {
        id: "catwalk-detection",
        title: "Catwalk Detection",
        category: "Computer vision",
        description: "I used a webcam and a YOLO model to detect cats in real time and lock a Windows computer when a cat appears.",
        image: { src: catwalk, alt: "Catwalk Detection output with a detection box around a cat" },
        technologies: ["Python", "OpenCV", "YOLO"],
        links: [["Source code", "https://github.com/Andreachurchwell/camera-face-detection"]],
    },
];

function ProjectLink({ label, href, primary = false }) {
    return (
        <a className={primary ? "project-link project-link-primary" : "project-link"} href={href} target="_blank" rel="noreferrer">
            {label} <span aria-hidden="true">↗</span>
        </a>
    );
}

function ProjectCard({ project }) {
    const { id, title, category, description, cover, image, status, technologies, links } = project;
    const images = [cover, image].filter(Boolean);

    return (
        <article className={cover ? "project-card project-card-wide" : "project-card"} id={id} aria-labelledby={`${id}-title`}>
            <div className="project-copy">
                <p className="project-category">{category}</p>
                <h3 id={`${id}-title`}>{title}</h3>
                <p className="project-description">{description}</p>
                {status && <p className="project-status">{status}</p>}
                <ul className="project-stack" aria-label="Technologies">
                    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                {links && (
                    <div className="project-links">
                        {links.map(([label, href], index) => (
                            <ProjectLink key={href} label={label} href={href} primary={links.length > 1 && index === 0} />
                        ))}
                    </div>
                )}
            </div>
            {images.length > 0 && (
                <div className="project-media">
                    {images.map(({ src, alt }) => (
                        <div className="project-image" key={src}>
                            <img src={src} alt={alt} loading="lazy" decoding="async" />
                        </div>
                    ))}
                </div>
            )}
        </article>
    );
}

function Projects() {
    return (
        <section className="projects" id="projects" aria-labelledby="projects-title">
            <h2 id="projects-title">Featured projects</h2>
            <div className="project-grid project-grid-featured">
                {featured.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>

            <section className="open-source" id="open-source" aria-labelledby="open-source-title">
                <div>
                    <h2 id="open-source-title">Open source</h2>
                    <p>I contributed to CesiumJS through FCF and worked with maintainers on two issues in the 3D mapping engine.</p>
                </div>
                <div className="contributions">
                    <article>
                        <h3>glTF texture loading</h3>
                        <p>I traced invalid sampler wrap modes and worked with maintainers on a fallback for texture loading.</p>
                        <ProjectLink label="Merged PR #13562" href="https://github.com/CesiumGS/cesium/pull/13562" />
                    </article>
                    <article>
                        <h3>Google Maps attribution</h3>
                        <p>I compared attribution across zoom levels and traced the repeated credits to overlapping provider responses.</p>
                        <ProjectLink label="Investigation #12944" href="https://github.com/CesiumGS/cesium/issues/12944" />
                    </article>
                </div>
            </section>

            <h2>More projects</h2>
            <div className="project-grid project-grid-additional">
                {additional.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
        </section>
    );
}

export default Projects;
