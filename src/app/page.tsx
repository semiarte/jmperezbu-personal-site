import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { siteConfig } from "@/content/config/site";
import ProjectsSection from "@/components/ProjectsSection";
import { getAllProjects } from "@/lib/projects";

const navigationLinks = siteConfig.navigation.map(nav => ({
  label: nav.label,
  path: nav.path,
}));

export default function Home() {
  // Fetch exactly 4 projects (server-side)
  const projects = getAllProjects().slice(0, 3);

  // Site configuration data
  const siteConfigData = {
    authorName: siteConfig.author.name,
    authorTitle: "Frontend Developer & UX/UI Designer",
    authorIntro: "I transform ideas into functional digital solutions",
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-180 from-(--navy) to bg-(--dark-navy) text-slate-200 scroll-smooth">
      <Header navigationLinks={navigationLinks} authorName={siteConfigData.authorName} />
      <main className="flex-1 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section id="hero">
          <Hero
            authorTitle={siteConfigData.authorTitle}
            authorIntro={siteConfigData.authorIntro}
          />
        </section>
        <Experience />
        <ProjectsSection projects={projects} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
