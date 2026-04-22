import FluidBackground from './components/FluidBackground';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <FluidBackground />
      <main>
        <Hero />
        <Timeline />
        <Footer />
      </main>
    </>
  );
}
