// Components
import Button from "./Button";

// Icons
import { RiStarFill } from "@remixicon/react";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

export default function Hero() {
  return (
    <section className="pt-12 lg:pt-18 pb-20">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="container grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center"
      >
        <div className="space-y-2.5 sm:text-center lg:text-left">
          <motion.div
            variants={variants.fadeInUp}
            className="bg-yellow-400 px-3 inline-flex items-center gap-1 py-1 -rotate-2 transform"
          >
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <RiStarFill key={i} size={12} />
              ))}
            </div>
            <p className="text-xs font-bold tracking-wider">"A JOY TO USE"</p>
          </motion.div>
          <motion.h1
            variants={variants.fadeInUp}
            className="text-4xl font-semibold leading-[1.1] md:text-5xl lg:text-6xl"
          >
            Professional and Lifelong learning comes here
          </motion.h1>
          <motion.p
            variants={variants.fadeInUp}
            className="text-neutral-600 max-w-lg sm:mx-auto lg:mx-0"
          >
            Expand your knowledge and skills with our comprehensive courses
            designed by industry experts.
          </motion.p>

          <motion.div
            variants={variants.fadeInUp}
            className="mt-8 grid gap-4 sm:flex sm:justify-center lg:justify-start"
          >
            <Button label={"Get Started"} primary />
            <Button label={"Explore Courses"} />
          </motion.div>
        </div>

        <motion.div variants={variants.fadeIn} className="relative mx-auto p-5">
          <div className="max-w-95 w-full shadow-img mx-auto rounded-t-full bg-lime-600 flex items-center justify-center overflow-hidden">
            <img
              src="/images/hero-img.png"
              alt="hero image"
              width={440}
              height={592}
            />
          </div>
          <img
            src="/images/book-icon.png"
            alt="book icon"
            width={64}
            height={64}
            className="absolute top-20 left-0 -rotate-12"
          />
          <img
            src="/images/star-icon.png"
            alt="star icon"
            width={64}
            height={64}
            className="absolute top-20 right-0"
          />

          <div className="bg-white shadow-util absolute left-0 bottom-20 px-8 py-6 rounded-lg sm:-left-10 space-y-2 ">
            <span className="bg-lime-100 flex items-center justify-center rounded-lg">
              <img
                src="/images/hero-card-icon.png"
                alt="hero card icon"
                width={64}
                height={64}
              />
            </span>
            <p className="text-center ">
              <span className="font-bold">100k+</span> students <br /> learn
              daily
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
