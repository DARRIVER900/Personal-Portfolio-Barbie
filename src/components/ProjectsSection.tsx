import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import carebitesMockup from "../assets/carebites-mockup.png";
import altaPintaMockup from "../assets/altapinta-mockup.png";

import ercot1 from "../assets/ercot1.png";
import ercot2 from "../assets/ercot2.png";

interface Project {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  cover: string;
  summary: string;
  images: string[];
}

const projects = [
  {
    title: "CareBites — Food Donation Platform",

    description:
      "CareBites is a digital platform designed to connect food donors with people and organizations in need, addressing food waste and access to food through a structured donation process.",

    tags: [
      "Product Design",
      "Prototyping",
      "User Research",
      "Data Analysis",
      "Figma",
    ],

    gradient:
      "from-starry-blue via-lavender-swirl to-starry-blue-deep",

    cover: carebitesMockup,

    summary:
      "CareBites explores how technology can facilitate food donation by connecting donors with beneficiaries through a digital platform. I investigated donation habits and barriers through mixed-method research with 52 participants, analyzed the findings to identify key factors such as trust, food safety and communication, and translated those insights into an interactive mobile prototype. Usability testing achieved 100% task completion and approximately 90% user acceptance.",

    images: [carebitesMockup],
  },

  {
    title: "Alta Pinta — Mobile Coffee App",

    description:
      "Alta Pinta is a mobile coffee ordering application developed in Kotlin for Android, allowing customers to browse products, check availability and place orders directly from the app.",

    tags: [
      "Kotlin",
      "Android",
      "API Integration",
      "Mobile Development",
      "Figma",
    ],

    gradient:
      "from-starry-blue via-lavender-swirl to-starry-blue-deep",

    cover: altaPintaMockup,

    summary:
      "I first designed the application in Figma and then implemented the mobile interface in Kotlin using Android Studio. The application integrates an external API to retrieve coffee-shop information and supports product browsing, availability and ordering, connecting the interface with application data rather than remaining only as a visual prototype",

    images: [altaPintaMockup],
  },

  {
    title: "ERCOT Demand Forecasting — LSTM",

    description:
      "A machine learning project that analyzes historical ERCOT electricity demand data to identify patterns and forecast future demand, supporting planning and maintenance decisions through deep learning and AI-assisted analysis.",

    tags: [
      "Machine Learning",
      "LSTM",
      "Time Series",
      "Gemini API",
      "Data Analysis",
    ],

    gradient:
      "from-sage-green via-starry-blue to-lavender-swirl",

    cover: ercot1,

    summary:
      "I analyzed historical ERCOT electricity demand data to identify patterns and develop forecasts that could support planning and maintenance decisions. I built an LSTM model using a 300-day input window to forecast demand across 10-, 20-, and 65-day horizons, evaluating predictions with MAE, RMSE, MAPE and SMAPE. I then used the Gemini API to analyze and cross-check model outputs, finding more stable predictions at the 20-day horizon and using longer-range forecasts to identify potential periods for maintenance planning.",

    images: [ercot1, ercot2],
  },
] satisfies Project[];

const renderCaseStudyImages = (images: string[], title: string) => (
  <div
    className={
      images.length === 1
        ? "flex justify-center"
        : "grid grid-cols-2 items-start justify-items-center gap-3 sm:gap-4 w-full"
    }
  >
    {images.map((img, index) => (
      <motion.div
        key={`${title}-${index}`}
        className="flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
      >
        <img
          src={img}
          alt={`${title} ${index + 1}`}
          loading="lazy"
          className="h-auto w-auto max-w-full rounded-2xl object-contain transition duration-500 hover:scale-105"
        />
      </motion.div>
    ))}
  </div>
);

const ProjectsSection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    setSelected((prev) => (prev === index ? null : index));
  };

  const activeProject = selected !== null ? projects[selected] : null;

  return (
    <section id="proyectos" className="relative py-28 px-6">
      <div className="absolute inset-0 swirl-overlay" />

      <div className="relative max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-body tracking-[0.3em] uppercase text-primary mb-3">
            ✦ Selected Work ✦
          </p>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">
            Projects
          </h2>

          <p className="text-muted-foreground mt-4 font-body italic">
            "A selection of projects where I explore software, data, technology and real-world problems."
          </p>
        </motion.div>

        {/* PROJECT CARDS */}
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent className="-ml-6">
            {projects.map((project, i) => (
              <CarouselItem
                key={project.title}
                className="basis-[85%] pl-6 sm:basis-1/2 lg:basis-1/3"
              >
                <motion.button
                  type="button"
                  onClick={() => handleSelect(i)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass-card group flex h-full w-full flex-col overflow-hidden p-0 text-left transition-all duration-300 ${
                    selected === i ? "ring-2 ring-primary" : "hover:-translate-y-1"
                  }`}
                >
                  <div className="relative h-56 w-full overflow-hidden bg-secondary/40 flex items-center justify-center">
                    <img
                      src={project.cover}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-40`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display font-bold text-2xl text-foreground mb-2">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed font-body line-clamp-3 mb-4">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-body px-3 py-1 rounded-full bg-secondary text-muted-foreground border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1 text-primary text-sm font-body">
                      {selected === i ? "Hide case study" : "View case study"}
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          selected === i ? "rotate-90" : ""
                        }`}
                      />
                    </span>
                  </div>
                </motion.button>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="hidden lg:-left-12 lg:flex" />
          <CarouselNext className="hidden lg:-right-12 lg:flex" />
        </Carousel>

        {/* CASE STUDY MODAL */}
        <Dialog
          open={activeProject !== null}
          onOpenChange={(open) => !open && setSelected(null)}
        >
          <DialogContent className="max-w-3xl w-[92vw] max-h-[85vh] overflow-y-auto glass-card border-border/60 p-6 md:p-10">
            {activeProject && (
              <div className="relative">
                <div
                  className={`absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br ${activeProject.gradient} opacity-10`}
                />

                <DialogHeader>
                  <DialogTitle className="font-display font-bold text-3xl text-foreground text-center">
                    {activeProject.title}
                  </DialogTitle>
                </DialogHeader>

                <div className="mt-6">
                  {renderCaseStudyImages(activeProject.images, activeProject.title)}
                </div>

                <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl mx-auto font-body text-center">
                  {activeProject.summary}
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default ProjectsSection;