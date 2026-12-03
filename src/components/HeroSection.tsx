import { motion } from "framer-motion";
import heroBg from "@/assets/vangogh-hero-bg.jpg";
import profileImg from "@/assets/f1.jpg";


const stars = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 80 + 5}%`,
  left: `${Math.random() * 90 + 5}%`,
  size: Math.random() * 4 + 2,
  delay: Math.random() * 3,
}));

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background painting */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      {/* Twinkling stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-sunflower-gold animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      <div className="relative z-10 text-center max-w-3xl px-6">
        
        <motion.p
          className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          ✦ Personal Portfolio ✦
        </motion.p>

        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-[1.1]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <span className="text-gradient-gold">Barbara Daria Rivera Anguiano</span>
        </motion.h1>
        
        <motion.p
        className="text-base md:text-lg text-primary font-body tracking-wide mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48 }}
        >
        Software Engineering Student
        </motion.p>

        <motion.div
        className="flex justify-center mb-8"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.6 }}
        >
      <div className="p-1 rounded-full bg-gradient-to-br from-sunflower-gold via-warm-orange to-lavender-swirl golden-glow">
    
      <img
      src={profileImg}
      alt="Barbara Daria Rivera Anguiano"
      className="
        w-40
        h-40
        md:w-48
        md:h-48
        rounded-full
        object-cover
        border-4
        border-background
      "
    />

    </div>
    </motion.div>

        <motion.p
          className="text-lg md:text-xl text-foreground/70 max-w-xl mx-auto mb-10 font-body leading-relaxed italic"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          "I’m a Software Engineering student who enjoys turning real-world problems into practical technology. I combine software development, data-driven problem solving and human-centered thinking to build solutions that are useful, accessible and meaningful.
          From web and mobile applications to machine learning and IoT, I’m always looking for new ways to learn, build and create technology with a purpose."
        </motion.p>

        <motion.div
        className="flex flex-wrap justify-center gap-3 mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        >
      {[
        "UX Research",
        "Interaction Design",
        "Prototyping",
        "Usability Testing",
        "Frontend Development",
      ].map((skill) => (
      <span
      key={skill}
      className="px-4 py-2 rounded-full border border-primary/30 bg-secondary/50 text-sm font-body text-muted-foreground"
    >
      {skill}
      </span>
      ))}
    </motion.div>

        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >

          <a
            href="#proyectos"
            className="px-8 py-3 bg-primary text-primary-foreground font-display font-semibold rounded-full golden-glow hover-float text-sm tracking-wide"
          >
            View Case Studies
          </a>
          <a
            href="#sobre-mi"
            className="px-8 py-3 border border-primary/40 text-foreground font-display font-semibold rounded-full hover-float text-sm tracking-wide"
          >
            Get to know me
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;