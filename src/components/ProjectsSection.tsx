import { motion } from "framer-motion";

import care1 from "../assets/care1.png";
import care2 from "../assets/care2.png";
import care3 from "../assets/care3.png";
import care4 from "../assets/care4.png";
import care5 from "../assets/care5.png";
import care6 from "../assets/care6.png";
import care7 from "../assets/care7.png";
import care8 from "../assets/care8.png";
import care9 from "../assets/care9.png";
import care10 from "../assets/care10.png";
import care11 from "../assets/care11.png";
import care12 from "../assets/care12.png";
import care13 from "../assets/care13.png";

import tree1 from "../assets/tree1.png";
import tree2 from "../assets/tree2.png";
import tree3 from "../assets/tree3.png";
import tree4 from "../assets/tree4.png";
import tree5 from "../assets/tree5.png";
import tree6 from "../assets/tree6.png";
import tree7 from "../assets/tree7.png";
import tree8 from "../assets/tree8.png";
import tree9 from "../assets/tree9.png";

import caf1 from "../assets/caf1.jpeg";
import caf2 from "../assets/caf2.jpeg";
import caf3 from "../assets/caf3.jpeg";
import caf4 from "../assets/caf4.jpeg";

const projects = [
  {
    title: "CareBites",

    description:
      "Designed a mobile application prototype in Figma focused on reducing food waste by connecting donors and beneficiaries through accessible and intuitive digital workflows. Applied Design Thinking methodologies through attitudinal and behavioral user research to better understand user needs, motivations, and pain points. Conducted usability testing and iterative prototyping processes achieving a 100% task completion rate and 90% user acceptance. Selected for the Student Design Competition 2026 at CLIHC due to its social impact and user-centered innovation approach.",

    tags: [
      "UX/UI",
      "Design Thinking",
      "User Research",
      "Usability Testing",
      "Figma",
    ],

    gradient:
      "from-starry-blue via-lavender-swirl to-starry-blue-deep",

    sections: [
      {
        subtitle: "Research & User Analysis",
        images: [care12, care13],
      },

      {
        subtitle: "Prototype",
        images: [care1, care2, care3, care4, care5, care6, care7, care8, care9, care10, care11],
      },

    ],
  },

  {
    title: "TreeHouse",

    description:
      "Designed a real estate mobile application prototype in Figma focused on simplifying property discovery and appointment scheduling experiences. Applied User-Centered Design methodologies through attitudinal and behavioral research to analyze how users interact with rental and property-search platforms. Used information architecture techniques such as card sorting and tree testing to improve navigation flows, content organization, and usability across the application and User-Personas.",

    tags: [
      "User-Centered Design",
      "Information Architecture",
      "Card Sorting",
      "Tree Testing",
      "User Personas",
      "Figma",
    ],

    gradient:
      "from-sunflower-gold via-warm-orange to-sunflower-amber",

    sections: [
      {
        subtitle: "User Research",
        images: [tree7, tree8, tree9],
      },

      {
        subtitle: "Prototype & UI Design",
        images: [tree1, tree2, tree3, tree4, tree5, tree6],
      },
    ],
  },

  {
    title: "Alta Pinta Coffee App",

    description:
      "Designed a mobile coffee shop application focused on creating a visually engaging and intuitive ordering experience for users. Developed high-fidelity interfaces and interactive prototypes in Figma emphasizing accessibility, clean navigation flows, product discovery, and mobile usability. Focused on improving the digital purchasing experience through user-centered visual design and intuitive interaction patterns.",

    tags: [
      "UI/UX",
      "Prototyping",
      "Mobile Design",
      "User Flows",
      "Figma",
    ],

    gradient:
      "from-starry-blue via-lavender-swirl to-starry-blue-deep",

    sections: [
      {
        subtitle: "Interface Design",
        images: [caf1, caf2, caf3, caf4],
      },
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section id="proyectos" className="relative py-28 px-6">
      <div className="absolute inset-0 swirl-overlay" />

      <div className="relative max-w-5xl mx-auto">

        {/* TITLE */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-body tracking-[0.3em] uppercase text-primary mb-3">
            ✦ Works ✦
          </p>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">
            Projects
          </h2>

          <p className="text-muted-foreground mt-4 font-body italic">
            "I dream my paintings, and then I paint my dreams"
          </p>
        </motion.div>

        {/* PROJECTS */}
        <div className="flex flex-col gap-32">

          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="space-y-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >

              {/* PROJECT INFO */}
              <div className="text-center max-w-3xl mx-auto">

                <h3 className="font-display font-bold text-3xl text-foreground mb-4">
                  {project.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed font-body mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap justify-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-body px-3 py-1 rounded-full bg-secondary text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* SECTIONS */}
              <div className="space-y-16">

                {project.sections.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="space-y-8">

                    {/* SUBTITLE */}
                    <div className="text-center">
                      <h4 className="font-display text-2xl text-foreground">
                        {section.subtitle}
                      </h4>
                    </div>

                    {/* IMAGE GALLERY */}
                    <div className="flex flex-wrap justify-center gap-6">

                      {section.images.map((img, index) => (
                        <div
                          key={index}
                          className={`overflow-hidden rounded-3xl`}
                        >

                          <img
                            src={img}
                            alt={`${project.title}-${index}`}
                            loading="lazy"
                            className={`
                                w-[260px]
                                h-[520px]
                                object-contain
                                rounded-3xl
                                hover:scale-105
                                transition
                                duration-500
                            `}
                          />
                        </div>
                      ))}

                    </div>
                  </div>
                ))}

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;