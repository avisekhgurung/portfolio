import React from "react";
import { motion } from "framer-motion";

type ProjectItem = {
  id: string;
  name: string;
  description: string;
  techBadges: string[];
  github: string;
  liveDemo: string;
  image?: string;
};

type Props = {
  projects: ProjectItem[];
};

const Projects = ({ projects }: Props) => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="section-title">Projects</p>
        <h2 className="section-heading mb-16">What I&apos;ve Built</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card elevated-3d rounded-xl overflow-hidden flex flex-col"
            >
              {/* Screenshot placeholder */}
              <div className="aspect-video bg-orange-100/70 overflow-hidden">
                <img
                  src={project.image || "/download.jpg"}
                  alt={`${project.name} screenshot`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {project.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techBadges.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-slate-700"
                      >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    GitHub
                  </a>
                  {project.liveDemo !== "#" && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
