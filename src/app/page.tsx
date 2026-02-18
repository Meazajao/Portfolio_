import SideNav from "@/components/layout/SideNav";
import HomeSection from "@/components/sections/HomeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AboutContactSection from "@/components/sections/AboutContactSection";
import Footer from "@/components/layout/Footer";

export default function Page() {
  return (
    <>
      <SideNav />

      <section id="home" className="snap-section">
        <HomeSection />
      </section>

      <section id="projects" className="snap-section">
        <ProjectsSection />
      </section>

      <section id="about" className="snap-section">
        <AboutContactSection />
      </section>

      {/* Footer utanför snap-systemet */}
      <Footer />
    </>
  );
}
