import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import botanicalWallpaper from "./assets/botanical-wallpaper.webp";

function App() {
    return (
        <>
            <a className="skip-link" href="#about">Skip to content</a>
            <div className="site-wallpaper" aria-hidden="true">
                <img src={botanicalWallpaper} alt="" />
            </div>
            <header className="site-opening">
                <Navbar />
                <Hero />
            </header>
            <main id="main-content">
                <Projects />
                <Contact />
            </main>
            <footer className="site-footer">
                <span>Andrea Churchwell</span>
                <a href="#about">Back to top ↑</a>
            </footer>
        </>
    );
}

export default App;
