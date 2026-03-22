// Data
import { categoriesItems } from "../data/data";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

export default function CourseCategories() {
  return (
    <section className="py-20">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="container"
      >
        <motion.h2
          variants={variants.fadeInUp}
          className="section-title text-center"
        >
          Explore 4000+ Free <br /> Online courses
        </motion.h2>

        <motion.div
          variants={variants.fadeInUp}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10"
        >
          {categoriesItems.map((item) => (
            <div
              className="p-6 border border-neutral-200 bg-white cursor-pointer hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] 
              rounded-xl hover:border-black focus:border-black focus:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-300"
              key={item.id}
            >
              <span className="text-neutral-700 inline-flex">
                <item.icon size={30} />
              </span>
              <h3 className="font-bold text-xl mb-3">{item.title}</h3>
              <p className="text">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
  