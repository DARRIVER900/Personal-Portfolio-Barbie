import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface Slide {
  title: string;
  subtitle: string;
  description: string;
  images: string[];
}

interface Props {
  slides: Slide[];
}

const JourneyCarousel = ({ slides }: Props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();

    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const renderImages = (images: string[], title: string) => {

    // 1 Imagen
    if (images.length === 1) {
      return (
        <motion.img
          src={images[0]}
          alt={title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          className="
            w-full
            h-[280px]
            sm:h-[340px]
            md:h-[380px]
            object-cover
            rounded-3xl
            hover:scale-[1.02]
            transition
            duration-500
          "
        />
      );
    }

    // 2 Imágenes
    if (images.length === 2) {
      return (
        <div className="grid md:grid-cols-2 gap-4">

          {images.map((img, index) => (

            <motion.img
              key={index}
              src={img}
              alt={`${title} ${index + 1}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * .08
              }}
              className="
                w-full
                aspect-[4/3]
                object-cover
                rounded-3xl
                hover:scale-[1.02]
                transition
                duration-500
              "
            />

          ))}

        </div>
      );
    }

    // 4 imágenes
    if (images.length === 4) {
      return (
        <div className="grid md:grid-cols-2 gap-4">

          {images.map((img, index) => (

            <motion.img
              key={index}
              src={img}
              alt={`${title} ${index + 1}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * .08
              }}
              className="
                w-full
                aspect-square
                object-cover
                rounded-3xl
                hover:scale-[1.02]
                transition
                duration-500
              "
            />

          ))}

        </div>
      );
    }

    // 5 o más imágenes
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

        {images.map((img, index) => (

          <motion.img
            key={index}
            src={img}
            alt={`${title} ${index + 1}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * .08
            }}
            className="
              w-full
              aspect-square
              object-cover
              rounded-3xl
              hover:scale-[1.02]
              transition
              duration-500
            "
          />

        ))}

      </div>
    );
  };

  return (
  <motion.section
    className="mt-16 max-w-3xl mx-auto"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
  >
    {/* Heading */}

    <div className="text-center mb-8">

      <p className="text-sm font-body tracking-[0.3em] uppercase text-primary mb-3">
        ✦ My Story ✦
      </p>

      <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">
        Journey Through Design
      </h2>

      <p className="text-muted-foreground italic mt-5">
        Every project represents a milestone in my growth as a designer.
      </p>

      {/* Navigation */}

      <div className="flex items-center justify-center gap-4 mt-6">

        <button
          onClick={scrollPrev}
          disabled={!emblaApi?.canScrollPrev()}
          className="
          glass-card
          p-3
          rounded-full
          border
          border-primary/40
          hover:border-primary
          hover:scale-110
          transition-all
          duration-300
          disabled:opacity-40
          disabled:cursor-not-allowed
          "
        >
        <ChevronLeft className="w-6 h-6 text-sunflower-gold" />
        </button>

        <div className="text-center">

          <p className="text-sm italic text-muted-foreground">
            Drag or use the arrows
          </p>

          <p className="text-xs text-primary tracking-[0.25em] mt-1">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </p>

        </div>

        <button
          onClick={scrollNext}
          disabled={!emblaApi?.canScrollNext()}
          className="
            glass-card
            p-3
            rounded-full
            border
            border-primary/40
            hover:border-primary
            hover:scale-110
            transition-all
            duration-300
            disabled:opacity-40
            disabled:cursor-not-allowed
          "
        >
          <ChevronRight className="w-6 h-6 text-sunflower-gold" />
        </button>

      </div>

    </div>

    {/* Embla */}

    <div
      className="overflow-x-hidden overflow-y-visible"
      ref={emblaRef}
    >

      <div className="flex">

        {slides.map((slide, index) => (

          <div
            key={index}
            className={`flex-[0_0_100%] px-4 pb-2 ${
              index === selectedIndex ? "" : "h-0 overflow-hidden"
            }`}
          >

            <div className="glass-card px-6 pt-6 pb-5 md:px-8 md:pt-8 md:pb-6">

              {/* Images */}

              {renderImages(slide.images, slide.title)}

              {/* Text */}

              <div className="mt-8 text-center">

                <p className="text-primary uppercase tracking-[0.25em] text-sm mb-2">
                  {slide.subtitle}
                </p>

                <h3 className="text-3xl font-display font-bold text-gradient-gold mb-5">
                  {slide.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto font-body">
                  {slide.description}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  </motion.section>
);

};

export default JourneyCarousel;