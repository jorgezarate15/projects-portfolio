import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Education from './sections/Education.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <a className="skip-link" href="#main-content">
        Saltar al contenido principal
      </a>
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
