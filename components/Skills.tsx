import React from "react";
import { motion } from "framer-motion";

type SkillsData = {
  backend: string[];
  database: string[];
  frontend: string[];
  ai: string[];
};

type Props = {
  skills: SkillsData;
};

const skillCategories = [
  { title: "Backend", key: "backend" as const },
  { title: "Database", key: "database" as const },
  { title: "Frontend", key: "frontend" as const },
  { title: "AI", key: "ai" as const },
];

const Skills = ({ skills }: Props) => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="section-title">Skills</p>
        <h2 className="section-heading mb-16">Technologies I Work With</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card elevated-3d rounded-xl p-6 md:p-8"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills[category.key].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium bg-primary/10 text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
