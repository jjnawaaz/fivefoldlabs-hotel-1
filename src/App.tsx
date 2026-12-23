import { Navbar } from "./components/layout/Navbar";

import { Hero } from "./sections/hero/Hero";
import { About } from "./sections/about/About";
import { Rooms } from "./sections/rooms/Rooms";
import { Dining } from "./sections/dining/Dining";
import { Experiences } from "./sections/experiences/Experiences";
import { Gallery } from "./sections/gallery/Gallery";
import { SiteIntro } from "./components/layout/SiteIntro";
import { Footer } from "./components/layout/Footer";

export function App() {
  return (
    <>
      <SiteIntro>
        <Navbar />

        <main>
          <Hero />
          <About />
          <Rooms />
          <Dining />
          <Experiences />
          <Gallery />
        </main>

        <Footer />
      </SiteIntro>
    </>
  );
}
