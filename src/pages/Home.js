import Backdrop from '../components/Backdrop';
import CustomCursor from '../components/CustomCursor';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import StylePicker from '../components/StylePicker';
import { useStyle } from '../styles/StyleContext';
import '../styles/index.css'; // after the components' own stylesheets, which the styles build on

function Home() {
  const { style } = useStyle();

  return (
    <>
      <Backdrop styleId={style.id} />
      {/* A new key rebuilds the page, so each style plays its entrance animations. */}
      <div className="home" key={style.id}>
        {style.cursor && <CustomCursor />}
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <StylePicker />
    </>
  );
}

export default Home;
