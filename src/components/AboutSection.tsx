import { motion } from "framer-motion";
import { Code, Palette, BarChart3 } from "lucide-react";

/* PERSONAL IMAGES */
import r1 from "../assets/r1.jpeg";
import b1 from "../assets/b1.jpeg";
import b2 from "../assets/b2.jpeg";
import b3 from "../assets/b3.jpeg";

import cai1 from "../assets/cai1.jpeg";
import cai2 from "../assets/cai2.jpeg";
import cai3 from "../assets/cai3.jpeg";
import cai4 from "../assets/cai4.jpeg";
import cai5 from "../assets/cai5.jpeg";

import a1 from "../assets/a1.jpeg";
import a2 from "../assets/a2.jpeg";

import ada1 from "../assets/ada1.jpeg";

import t1 from "../assets/t1.jpeg";

import c1 from "../assets/c1.jpeg";
import c2 from "../assets/c2.jpeg";
import c3 from "../assets/c3.jpeg";
import c4 from "../assets/c4.jpeg";

const focuses = [
  {
    icon: Code,
    title: "Frontend Dev",
    description:
      "Modern web applications (React, TypeScript) that build interfaces telling visual stories.",
    gradient: "from-starry-blue to-lavender-swirl",
  },

  {
    icon: Palette,
    title: "UI Engineering",
    description:
      "Design + development of scalable interfaces",
    gradient: "from-sunflower-gold to-warm-orange",
  },

  {
    icon: BarChart3,
    title: "UX Design",
    description:
      "User research, usability testing and interaction design",
    gradient: "from-sage-green to-starry-blue",
  },
];

/* GALLERY */
const galleryImages = [
  r1,
  a1,
  a2,
  b1,
  b2,
  b3,
  cai1,
  cai2,
  cai3,
  cai4,
  cai5,
  t1,
  ada1,
  c1,
  c2,
  c3,
  c4
];

const AboutSection = () => {
  return (
    <section id="sobre-mi" className="relative py-28 px-6">

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 swirl-overlay" />

      <div className="relative max-w-5xl mx-auto">

        {/* TITLE */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-body tracking-[0.3em] uppercase text-primary mb-3">
            ✦ About me ✦
          </p>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">
            My History
          </h2>
        </motion.div>

        {/* DESCRIPTION */}
        <motion.p
          className="text-center text-foreground/70 text-lg max-w-2xl mx-auto mb-20 leading-relaxed font-body italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Software Engineering student specialized in Frontend and UI/UX.
          I design and develop digital products focused on usability,
          accessibility and real-world impact.
        </motion.p>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {focuses.map((focus, i) => (
            <motion.div
              key={focus.title}
              className="glass-card p-8 text-center group hover-float relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >

              {/* Gradient accent on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${focus.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />

              <div className="relative z-10">

                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500">
                  <focus.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {focus.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed text-sm font-body">
                  {focus.description}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

        <motion.div
        className="max-w-3xl mx-auto mt-24 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        >

       <h3 className="text-2xl font-display font-bold text-gradient-gold mb-6">
        My Journey
      </h3>

      <p className="text-muted-foreground leading-relaxed font-body italic">
          My journey in software engineering began through robotics and accessibility-focused
          projects such as an automated smart cane for visually impaired users and an NFC-based
          access control system presented at ANUIES 2025. Over time, I discovered my passion
          for UI/UX and human-centered design, leading me to develop projects like CareBites,
          a platform created to reduce food waste and support communities through accessible
          digital experiences. Today, I focus on designing technology that combines usability,
          creativity, and meaningful social impact.
      </p>

      </motion.div>

        {/* PERSONAL GALLERY */}
        <motion.div
          className="mt-24 flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl"
            >

              <img
                src={img}
                alt={`gallery-${index}`}
                loading="lazy"
                className="
                  w-[260px]
                  h-[360px]
                  object-cover
                  rounded-3xl
                  hover:scale-105
                  transition
                  duration-500
                "
              />

            </div>
          ))}

        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;