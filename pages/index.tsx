import type { NextPage } from "next";
import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturedProject from "../components/FeaturedProject";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Contact from "../components/Contact";
import { portfolioData } from "../data/portfolio";

const Home: NextPage = () => {
  const { personal, featuredProject, experiences, projects, skills, education } =
    portfolioData;

  return (
    <div className="min-h-screen text-slate-900 font-sans antialiased">
      <Head>
        <title>{personal.name} - Backend-Focused Full Stack Developer</title>
        <meta
          name="description"
          content="Aviseh Gurung - Full Stack Developer with 5+ years of experience building scalable backend systems, microservices, and AI-powered applications using Node.js, PostgreSQL, and modern cloud technologies."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={`${personal.name} - Portfolio`} />
        <meta
          property="og:description"
          content={personal.description}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header socials={personal.socials} />

      <main className="relative">
        <section id="hero" className="section-3d">
          <Hero data={personal} />
        </section>

        <section id="featured" className="section-3d">
          <FeaturedProject data={featuredProject} />
        </section>

        <section id="experience" className="section-3d">
          <Experience experiences={experiences} />
        </section>

        <section id="projects" className="section-3d">
          <Projects projects={projects} />
        </section>

        <section id="skills" className="section-3d">
          <Skills skills={skills} />
        </section>

        <section id="education" className="section-3d">
          <Education data={education} />
        </section>

        <section id="contact" className="section-3d">
          <Contact
            data={{
              name: personal.name,
              email: personal.email,
              phone: personal.phone,
              location: personal.location,
            }}
          />
        </section>
      </main>

      <footer className="py-8 px-6 border-t border-orange-200/70 text-center bg-white/55 backdrop-blur-sm">
        <p className="text-sm text-slate-600" suppressHydrationWarning>
          © {new Date().getFullYear()} {personal.name}. Built with Next.js &
          Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default Home;
