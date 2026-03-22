// Hooks
import { useState } from "react";

// Components
import Button from "./Button";

// Data
import { courses } from "../data/data";

// Icons
import { RiStarFill } from "@remixicon/react";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

export default function Courses() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCourses = courses.filter((course) => {
    if (activeTab === "All") return true;
    return course.category === activeTab;
  });

  return (
    <section className="py-20 bg-gray-50 ">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="container"
      >
        <div className="text-center space-y-2.5">
          <motion.h2 variants={variants.fadeInUp} className="section-title">
            Explore Courses
          </motion.h2>
          <motion.p
            variants={variants.fadeInUp}
            className="text max-w-2xl mx-auto"
          >
            Discover our wide range of online courses designed to help you learn
            new skills and advance your career.
          </motion.p>
        </div>

        <div className="mt-8">
          <motion.div
            variants={variants.fadeInUp}
            className="flex flex-wrap justify-center gap-4"
          >
            {["All", "Popular", "Recent", "Design", "Marketing", "Coding"].map(
              (tab) => (
                <button
                  key={tab}
                  className={`shadow-util px-6 py-2.5 rounded-full font-medium transition-colors
                  ${activeTab === tab ? "bg-lime-200 hover:bg-lime-300 focus:bg-lime-300!" : "hover:bg-neutral-100 focus:bg-neutral-100!"}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ),
            )}
          </motion.div>

          <motion.div
            variants={variants.fadeInUp}
            className="mt-10 sm:mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden transition-all duration-300
                hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:border-black focus:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:border-black"
              >
                <div className="h-48 w-full flex items-center justify-center overflow-hidden relative">
                  <img
                    src={course.img}
                    alt={course.title}
                    width={course.width}
                    height={course.height}
                    className="w-full h-full object-cover"
                  />
                  {course.isNew === true && (
                    <div className="absolute top-4 right-4 bg-yellow-300 p-1.5 transform rotate-3 shadow-sm">
                      <span className="text-xs font-bold">New</span>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold">{course.title}</h3>
                  <p className="text">{course.author}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="shrink-0 bg-yellow-100 p-1 text-yellow-600 inline-flex">
                        <RiStarFill size={12} />
                      </span>
                      <p className="text-sm font-bold">{course.rating}</p>
                      <p className="text-xs text-neutral-500">
                        ({course.reviews})
                      </p>
                    </div>

                    <p className="text-lg font-bold">${course.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={variants.fadeInUp}>
            <Button
              label={"Explore all courses"}
              primary
              classes={"mt-12 mx-auto block"}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
