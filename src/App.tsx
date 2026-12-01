import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { BuiltWith } from './components/BuiltWith';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <BuiltWith />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
