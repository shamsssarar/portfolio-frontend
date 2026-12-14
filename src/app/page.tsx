import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent text-foreground">
      <Hero />
      <About />
      <ExperienceTimeline />
      <Projects />
      <Contact />
    </main>
  );
}
