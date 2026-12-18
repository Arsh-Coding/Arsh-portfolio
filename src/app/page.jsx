import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Work from './components/Project';
import Experience from './components/Experience';
import Stack from './components/Stack';
import About from './components/About';
import Contact from './components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <Work />
      <Experience />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
