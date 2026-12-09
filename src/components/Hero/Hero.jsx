import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="about" aria-labelledby="hero-title">
            <div className="hero-copy">
                <h1 id="hero-title">Andrea Churchwell</h1>
                <p className="hero-intro">I love using AI to build—and if sports are involved, even better.</p>
                <p className="hero-description">
                    I spent 15 years in dental care before getting my start in tech through a full-stack
                    development program. I was later accepted into Fair Chance Futures’ Applied AI
                    Solutions Engineering program, delivered in partnership with Columbia University.
                    Since then, I’ve worked with a team on an AI study tool, built sports analytics
                    dashboards, and contributed to CesiumJS.
                </p>
                <p className="hero-description">
                    I’m looking for my first role in tech and open to collaborations or conversations about AI, data, and sports.
                </p>
                <div className="hero-actions">
                    <a className="site-button site-button-primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
                    <a className="site-button" href={`${import.meta.env.BASE_URL}Andrea%20Churchwell_FCF_Resume.pdf`} download>Download résumé</a>
                </div>
            </div>
        </section>
    );
}

export default Hero;
