import React from "react";
import { motion } from "framer-motion";

type EducationData = {
  degree: string;
  institution: string;
  duration: string;
  specialization: string[];
};

type Props = {
  data: EducationData;
};

const Education = ({ data }: Props) => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="section-title">Education</p>
        <h2 className="section-heading mb-12">Academic Background</h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card elevated-3d rounded-xl p-8 md:p-10"
        >
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            {data.degree}
          </h3>
          <p className="text-lg font-medium text-primary mb-2">
            {data.institution}
          </p>
          <p className="text-slate-600 mb-4">
            {data.duration}
          </p>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-700">
              Specialization:
            </p>
            <ul className="list-disc list-inside text-slate-600">
              {data.specialization.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
