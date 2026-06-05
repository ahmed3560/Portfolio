import Navbar from './components/navbar';
import './App.css';
import Hero from './components/hero';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Projects from './components/Projects';
import Skills from './components/skills';
import Contact from './components/contact';



function App() {
  useEffect(() => {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
  })}, []);
  return (
    <div>
       <Navbar />
       <Hero /> 
       <Projects />
        <Skills />
        <Contact />
        <footer className="footer">        {/* ← new */}
        <p>© 2025 Ahmed Abdulrhman. Built with React ⚛️</p>
      </footer>
    </div>
  );
}

export default App;