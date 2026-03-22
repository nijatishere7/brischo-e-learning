// Data
import { testimonials } from "../data/data";

// Icons
import { RiDoubleQuotesR } from "@remixicon/react";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

export default function Testimonials() {
  return (
    <section className="py-20">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="container"
      >
        <div className="space-y-1.5">
          <motion.h2 variants={variants.fadeInUp} className="section-title">
            What learners are saying
          </motion.h2>
          <motion.p variants={variants.fadeInUp} className="text">
            Hear from our students about their learning experience.
          </motion.p>
        </div>

        <motion.div
          variants={variants.fadeIn}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-neutral-200 shadow-sm p-8 rounded-xl space-y-3.5 lg:nth-[2]:rotate-2"
            >
              <span className="size-8 bg-yellow-400 inline-flex items-center justify-center rounded-xl">
                <RiDoubleQuotesR />
              </span>
              <p className="text">{testimonial.text}</p>
              <div className="flex items-center gap-3">
                <div className="size-10">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    width={150}
                    height={150}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-bold">{testimonial.author}</p>
                  <p className="text truncate text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
