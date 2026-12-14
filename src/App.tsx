import './styles/App.css'
import Header from "./components/layout/Header.tsx";
import Footer from "./components/layout/Footer.tsx";
import Hero from "./components/layout/Hero.tsx";
import Projects from "./sections/Projects.tsx";
import Skills from './sections/Skills'
import EngineeringPractices from "./sections/EngineeringPractices.tsx";

function App() {

  return (
    <>
       <a
          href="#main-content"
          className="skip-link"
      >
          Skip to main content
       </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <EngineeringPractices />
      </main>
      <Footer />
    </>
  )
}

export default App
