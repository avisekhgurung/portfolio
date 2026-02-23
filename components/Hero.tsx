import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import SocialIcons from "./SocialIcons";

type PersonalInfo = {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  resumeUrl: string;
  profileImage?: string;
  socials: { name: string; url: string }[];
};

type Props = {
  data: PersonalInfo;
};

const Hero = ({ data }: Props) => {
  const handleDownload = () => {
    if (typeof window !== "undefined") {
      const link = document.createElement("a");
      link.href = data.resumeUrl;
      link.download = "Aviseh-Gurung-Resume.pdf";
      link.click();
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center glass-card elevated-3d rounded-3xl px-6 md:px-12 py-12"
      >
        {/* Profile image with fallback */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative w-24 h-24 md:w-28 md:h-28 mx-auto mb-8 rounded-full bg-orange-100 flex items-center justify-center overflow-hidden"
        >
          <Image
            src="/gurung.jpeg"
            alt={`${data.name} profile photo`}
            layout="fill"
            objectFit="cover"
            priority
          />
        </motion.div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-3">
          {data.name}
        </h1>
        <h2 className="text-xl md:text-2xl text-primary font-semibold mb-4">
          {data.title}
        </h2>
        <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-6">
          {data.subtitle}
        </p>
        <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto mb-10">
          {data.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <Link href="#projects">
            <button className="btn-primary">View Projects</button>
          </Link>
          <button
            onClick={handleDownload}
            className="btn-outline"
          >
            Download Resume
          </button>
          <Link href="#contact">
            <button className="btn-outline">Contact Me</button>
          </Link>
        </div>

        {/* Social links */}
        {/* <SocialIcons socials={data.socials} className="justify-center gap-4" /> */}
      </motion.div>
    </section>
  );
};

export default Hero;
