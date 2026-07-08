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
import care14 from "../assets/care14.png";
import care15 from "../assets/care15.png";
import care16 from "../assets/care16.png";
import care17 from "../assets/care17.png";
import care18 from "../assets/care18.png";
import care19 from "../assets/care19.jpg";

import tree1 from "../assets/tree1.png";
import tree2 from "../assets/tree2.png";
import tree3 from "../assets/tree3.png";
import tree4 from "../assets/tree4.png";
import tree5 from "../assets/tree5.png";
import tree6 from "../assets/tree6.png";
import tree7 from "../assets/tree7.png";
import tree8 from "../assets/tree8.png";
import tree9 from "../assets/tree9.png";
import tree10 from "../assets/tree10.png";
import tree11 from "../assets/tree11.png";

import caf1 from "../assets/caf1.jpeg";
import caf2 from "../assets/caf2.jpeg";
import caf3 from "../assets/caf3.jpeg";
import caf4 from "../assets/caf4.jpeg";
import caf12 from "../assets/caf12.png";

import P_C1 from "../assets/P_C1.png";
import P_C2 from "../assets/P_C2.png";
import P_C3 from "../assets/P_C3.png";
import P_C4 from "../assets/P_C4.png";

interface CaseStudyBlock {
  title: string;
  description: string;
  images: string[];
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  sections: CaseStudyBlock[];
}

const projects = [
  {
    title: "CareBites",

    description:
      "CareBites is a mobile application designed to reduce food waste while improving access to food for vulnerable communities by connecting donors and beneficiaries through an intuitive digital platform. The project was developed following the Design Thinking methodology and selected for the Student Design Competition (CLIHC 2026) because of its social impact and user-centered approach.",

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
        title: "Understanding the Problem",
        description:
          "Food waste remains a global challenge while thousands of people experience food insecurity every day. Before proposing solutions, I conducted attitudinal and behavioral research to better understand users' motivations, frustrations and donation habits. This research helped identify barriers that prevented people from donating surplus food and highlighted opportunities to create a more trustworthy and accessible digital experience.",
        images: [P_C1, P_C2, P_C3, P_C4],
      },

      {
        title: "User Research & Insights",
        description:
          "The research combined qualitative and quantitative methods including interviews, surveys and empathy mapping. Participants expressed concerns about trust, food safety and communication with organizations. These insights guided the definition of user personas, user journeys and the primary design requirements for the platform.",
        images: [care13, care14, care15],
      },

      {
        title: "Information Architecture & User Flows",
        description:
          "Based on the research findings, I organized the platform's information architecture to simplify navigation for both donors and beneficiaries. User flows were designed to reduce cognitive load and minimize the number of steps required to complete core tasks such as donating food, requesting donations and tracking deliveries.",
        images: [care18],
      },

      {
        title: "Wireframes & Iteration",
        description:
          "Low and mid-fidelity wireframes allowed rapid exploration of interface ideas before investing in visual design. Multiple iterations were tested to improve navigation clarity, hierarchy and interaction patterns based on continuous feedback.",
        images: [care17, care16],
      },

      {
        title: "High-Fidelity Prototype",
        description:
          "The final prototype was developed in Figma using accessible color palettes, consistent components and mobile-first interaction principles. The interface emphasizes clarity, accessibility and ease of use while supporting different user roles within the donation ecosystem.",
        images: [care1, care8, care9, care10, care11, care4, care5, care6, care7],
      },

      {
        title: "Validation & Results",
        description:
          "The prototype underwent usability testing with representative users. The evaluation achieved a 100% task completion rate and approximately 90% user acceptance, confirming that the proposed solution effectively supported users in completing key donation tasks while delivering a positive overall experience.",
        images: [care12,care19],
      },

    ],
  },

  {
    title: "TreeHouse",

    description:
      "TreeHouse is a mobile application designed to simplify the property search experience through intuitive navigation, efficient information architecture and user-centered interaction design. The project focused on helping users discover properties, compare options and schedule appointments with minimal friction.",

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
        title: "Understanding Home Search Behavior",
        description:
          "Research explored how people search for rental and purchase properties, identifying frustrations related to complex filtering systems, inconsistent information and overwhelming navigation. User interviews and behavioral analysis provided the foundation for the design decisions.",
        images: [tree10, tree11],
      },

      {
        title: "Information Architecture",
        description:
          "Card Sorting and Tree Testing were conducted to organize content into a navigation structure that matched users' mental models. These methods improved discoverability while reducing navigation complexity across the application.",
        images: [tree8, tree9, tree7],
      },

      {
        title: "User Personas & User Flows",
        description:
          "Personas and user journeys were created to represent different home seekers. These artifacts helped prioritize user needs, define task flows and ensure the interface addressed realistic scenarios throughout the design process.",
        images: [tree7],
      },

      {
        title: "High-Fidelity Prototype",
        description:
          "The final interface was designed in Figma following mobile-first principles, emphasizing visual clarity, intuitive navigation and efficient appointment scheduling. Components were organized into a scalable design system to ensure consistency across the application.",
        images: [tree1, tree2, tree3, tree4, tree5, tree6],
      },
    ],
  },

  {
    title: "Alta Pinta Coffee App",

    description:
      "Alta Pinta Coffee App is a mobile ordering experience designed to make browsing products and placing coffee orders fast, intuitive and visually engaging. The project focused on combining strong visual identity with usability principles to create a pleasant customer experience.",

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
        title: "Design Challenge",
        description:
          "The objective was to design an application capable of presenting a broad menu without overwhelming users. The challenge centered on improving product discovery while maintaining an engaging and aesthetically appealing interface.",
        images: [caf3],
      },

      {
        title: "High-Fidelity Interface",
        description:
          "Interactive mobile screens were designed in Figma with emphasis on visual hierarchy, intuitive navigation and smooth ordering flows. Components were carefully structured to create a consistent and scalable user interface. Color palettes, typography, iconography and layout compositions were explored to reinforce the coffee shop's identity while maintaining accessibility and readability across mobile devices.",
        images: [caf1, caf2, caf3, caf4],
      }
    ],
  },
] satisfies Project[];

const imageClassName = `
  block
  w-full
  h-full
  max-h-[560px]
  object-contain
  rounded-3xl
  hover:scale-[1.02]
  transition
  duration-500
`;

const imageContainerClassName =
  "flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl p-2";

const renderCaseStudyImages = (images: string[], title: string) => {
  const gridClassName =
    images.length === 1
      ? "grid grid-cols-1 gap-4 w-full max-w-4xl mx-auto"
      : images.length === 2
      ? "grid md:grid-cols-2 gap-4 w-full max-w-3xl mx-auto"
      : images.length === 4
      ? "grid md:grid-cols-2 gap-4 w-full max-w-4xl mx-auto"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mx-auto";

  return (
    <div className={gridClassName}>
      {images.map((img, index) => (
        <motion.div
          key={`${title}-${index}`}
          className={imageContainerClassName}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
        >
          <img
            src={img}
            alt={`${title} ${index + 1}`}
            loading="lazy"
            className={imageClassName}
          />
        </motion.div>
      ))}
    </div>
  );
};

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
              <div className="space-y-12">

                {project.sections.map((section, sectionIndex) => (
                  <motion.article
                    key={section.title}
                    className="glass-card p-6 md:p-10 relative overflow-hidden"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: sectionIndex * 0.08 }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10`}
                    />

                    <div className="relative z-10">
                      {renderCaseStudyImages(section.images, section.title)}

                      <div className="mt-12 text-center">
                        <p className="text-primary uppercase tracking-[0.25em] text-sm mb-3 font-body">
                          {String(sectionIndex + 1).padStart(2, "0")} /{" "}
                          {String(project.sections.length).padStart(2, "0")}
                        </p>

                        <h4 className="text-2xl md:text-3xl font-display font-bold text-gradient-gold mb-5">
                          {section.title}
                        </h4>

                        <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto font-body">
                          {section.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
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