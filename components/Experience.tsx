import React from "react";
import { motion } from "framer-motion";

type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  techBadges: string[];
};

type Props = {
  experiences: ExperienceItem[];
};

const Experience = ({ experiences }: Props) => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="section-title">Experience</p>
        <h2 className="section-heading mb-16">Work History</h2>

        {/* Timeline layout */}
        <div className="relative pl-8 md:pl-0">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-orange-200" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-8 md:-left-12 top-2 w-3 h-3 rounded-full bg-primary z-10" />

                {/* Content card */}
                <div className="ml-0">
                  <div className="glass-card elevated-3d rounded-xl p-6 md:p-8">
                    <p className="text-sm font-semibold text-primary mb-1">
                      {exp.duration}
                    </p>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {exp.role}
                    </h3>
                    <p className="text-lg font-medium text-slate-600 mb-4">
                      {exp.company}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {exp.responsibilities.map((item, i) => (
                        <li
                          key={i}
                          className="text-slate-600 text-sm"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.techBadges.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
