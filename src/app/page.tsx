import Header from "@/components/layout/Header";
import SideNav from "@/components/layout/SideNav";
import HomeSection from "@/components/sections/HomeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AboutContactSection from "@/components/sections/AboutContactSection";

export default function Page() {
  return (
    <>
      <Header />
      <SideNav />

      <main className="page-scroll">
        <section id="home" className="snap-section">
          <HomeSection />
        </section>

        <section id="projects" className="snap-section">
          <ProjectsSection />
        </section>

        <section id="about" className="snap-section">
          <AboutContactSection />
        </section>
      </main>
    </>
  );
}
