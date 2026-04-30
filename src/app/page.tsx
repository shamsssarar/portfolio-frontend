import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-foreground">
      <Hero />
      <About />
      <Projects />
      <Contact />
      {/* We will drop our Hero section here next */}
    </main>
  );
}
