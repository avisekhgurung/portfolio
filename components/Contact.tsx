import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  PhoneIcon,
  MapPinIcon,
  EnvelopeIcon,
  UserCircleIcon,
} from "@heroicons/react/24/solid";
import { useForm, SubmitHandler } from "react-hook-form";

type PersonalInfo = {
  name: string;
  email: string;
  phone: string;
  location: string;
};

type FormInput = {
  name: string;
  email: string;
  message: string;
};

type Props = {
  data: PersonalInfo;
};

const Contact = ({ data }: Props) => {
  const { register, handleSubmit, reset } = useForm<FormInput>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit: SubmitHandler<FormInput> = (formData) => {
    setIsSubmitted(true);
    window.location.href = `mailto:${data.email}?subject=Portfolio Contact from ${formData.name}&body=Hi, my name is ${formData.name}. ${formData.message} (${formData.email})`;
    reset({ name: "", email: "", message: "" });
    window.setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="section-title">Contact</p>
        <h2 className="section-heading mb-16">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 glass-card elevated-3d rounded-2xl p-8"
          >
            <h3 className="text-lg font-semibold text-slate-900 mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <UserCircleIcon className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-slate-600">
                  {data.name}
                </span>
              </div>
              <a
                href={`mailto:${data.email}`}
                className="flex items-center gap-4 hover:text-primary transition-colors"
              >
                <EnvelopeIcon className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-slate-600">
                  {data.email}
                </span>
              </a>
              <a
                href={`tel:${data.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 hover:text-primary transition-colors"
              >
                <PhoneIcon className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-slate-600">
                  {data.phone}
                </span>
              </a>
              <div className="flex items-center gap-4">
                <MapPinIcon className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-slate-600">
                  {data.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 glass-card elevated-3d rounded-2xl p-8"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Name
              </label>
              <input
                {...register("name", { required: true })}
                id="name"
                placeholder="Your name"
                className="contactInput"
                type="text"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Email
              </label>
              <input
                {...register("email", { required: true })}
                id="email"
                placeholder="your@email.com"
                className="contactInput"
                type="email"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Message
              </label>
              <textarea
                {...register("message", { required: true })}
                id="message"
                placeholder="Your message..."
                className="contactInput min-h-[120px] resize-y"
                rows={4}
              />
            </div>
            <button type="submit" className="btn-primary w-full md:w-auto">
              Send Message
            </button>
            {isSubmitted && (
              <p className="text-sm text-green-700 font-medium">
                Message sent successfully.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
