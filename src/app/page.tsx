import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { HomeCards } from "@/components/sections/HomeCards";
import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { KiranJewels } from "@/components/sections/KiranJewels";
import { Experience } from "@/components/sections/Experience";
import { XIMB } from "@/components/sections/XIMB";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HomeCards />
        <About />
        <Journey />
        <KiranJewels />
        <Experience />
        <XIMB />
      </main>
      <Footer />
    </>
  );
}
