import React from "react";
import { motion } from "framer-motion";

type FeaturedProjectData = {
  name: string;
  description: string;
  responsibilities: string[];
  techStack: string[];
  liveDemo: string;
  github: string;
  image?: string;
};

type Props = {
  data: FeaturedProjectData;
};

const FeaturedProject = ({ data }: Props) => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="section-title">Featured Project</p>
        <h2 className="section-heading mb-12">{data.name}</h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card elevated-3d rounded-2xl p-8 md:p-12"
        >
          {/* Screenshot placeholder */}
          <div className="aspect-video bg-orange-100/70 rounded-xl mb-8 overflow-hidden">
            <img
              src={data.image || "/download.jpg"}
              alt={`${data.name} screenshot`}
              className="w-full h-full object-cover"
              loading="lazy"


            />
          </div>

          <p className="text-slate-600 text-lg mb-8">
            {data.description}
          </p>
          

          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Key Responsibilities
          </h3>
          <ul className="space-y-2 mb-8">
            {data.responsibilities.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-slate-600"
              >
                <span className="text-primary mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mb-8">
            {data.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={data.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live Demo
            </a>
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProject;
