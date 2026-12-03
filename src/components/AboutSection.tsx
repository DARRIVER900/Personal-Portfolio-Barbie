import { motion } from "framer-motion";
import { Code, Palette, BarChart3 } from "lucide-react";
import JourneyCarousel from "./JourneyCarousel";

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
    icon: BarChart3,
    title: "Data & Machine Learning",
    description:
      "Working with data to explore patterns, build predictive models and understand problems through analysis, visualization and machine learning..",
    gradient: "from-sage-green to-starry-blue",
  },

  {
    icon: Palette,
    title: "Human-Centered Technolog",
    description:
      "Considering accessibility, usability and real user needs when building technology, especially in projects focused on solving everyday and social challenges.",
    gradient: "from-sunflower-gold to-warm-orange",
  },

  {
    icon: Code,
    title: "Software Development",
    description:
      "Building web and mobile applications while exploring different technologies, APIs, databases and development tools to turn ideas into functional solutions..",
    gradient: "from-starry-blue to-lavender-swirl",
  },
];

/* GALLERY */
const journeySlides = [
  {
    title: "Where It All Started",
    subtitle: "Engineering • Robotics",
    description:
      "My first experiences with technology came through robotics, where I became curious about how ideas could become something tangible. It was one of the experiences that made me realize I wanted to keep building and experimenting with technology.",

    images: [r1],
  },

  {
    title: "Designing for Accessibility",
    subtitle: "Assistive Technology",
    description:
      "Building an automated smart cane introduced me to accessibility-focused technology and showed me how engineering decisions can directly affect the way people interact with a solution.",

    images: [b1, b2, b3],
  },

  {
    title: "Building Technical Foundations",
    subtitle: "Access Control System",

    description:
      "Building an NFC-based access control system gave me the opportunity to work with hardware and software together, strengthening my understanding of how different technical components come together to create a functional system..",

    images: [cai1, cai2, cai3, cai4, cai5, t1],
  },

  {
    title: "Presenting Innovation",
    subtitle: "ANUIES",

    description:
      "Presenting the Water Leak Sensor at national innovation events pushed me outside the technical side of a project. I learned how to explain an idea clearly, defend design decisions and communicate its value to different audiences.",

    images: [a1, a2],
  },

  {
    title: "Empowering Future Women in STEM",
    subtitle: "ADA",

    description:
      "Through the ADA program, I had the opportunity to teach programming to young women interested in technology. Helping them build their first projects reminded me how important confidence and encouragement can be when entering STEM.",

    images: [ada1],
  },

  {
    title: "Create real solutions with positive impact",
    subtitle: "CareBites",

    description:
      "CareBites was one of the projects that showed me how research and technology can come together around a real social problem. Working on food waste and food accessibility pushed me to understand the problem beyond the technical solution and design around people's actual needs.",

    images: [c1, c2, c3, c4],
  },
];

const AboutSection = () => {
  return (
    <section id="sobre-mi" className="relative pt-28 pb-4 px-6">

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

          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">
            ✦ About me ✦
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
            I’m a Software Engineering student who enjoys learning by building. I like exploring different areas of technology, understanding how things work and turning ideas into practical solutions. 
            I’m especially drawn to projects where technology can make a meaningful difference.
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

        {/* PERSONAL GALLERY */}
        <JourneyCarousel slides={journeySlides} />

      </div>
    </section>
  );
};

export default AboutSection;