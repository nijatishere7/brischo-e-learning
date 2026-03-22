// Components
import Logo from "./Logo";

// Data
import { footerLinks } from "../data/data";

// Icons
import {
  RiTwitterFill,
  RiLinkedinFill,
  RiInstagramFill,
  RiFacebookBoxFill,
} from "@remixicon/react";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-9">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="container space-y-14 sm:space-y-20 lg:space-y-24"
      >
        <div className="grid gap-5 lg:gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1fr_0.7fr_0.8fr_0.8fr]">
          <motion.div variants={variants.fadeInUp} className="space-y-4">
            <Logo />
            <p className="text-neutral-400">
              Empowering learners worldwide with quality education and skills.
            </p>

            <div className="flex items-center gap-4">
              {[
                RiFacebookBoxFill,
                RiTwitterFill,
                RiInstagramFill,
                RiLinkedinFill,
              ].map((Icon) => (
                <a
                  href="#"
                  className="bg-neutral-800 rounded-full p-2 hover:bg-lime-600 focus:bg-lime-600 transition-colors duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((item) => (
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="space-y-3"
            >
              <p className="text-lg font-bold">{item.title}</p>
              <ul className="space-y-2">
                {item.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-lime-600 focus:bg-lime-600 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <motion.p variants={variants.fadeIn} className="text-neutral-400">
            &copy; {new Date().getFullYear()} Brischo. All rights reserved.
          </motion.p>

          <motion.div
            variants={variants.fadeIn}
            className="flex flex-wrap gap-5"
          >
            {["Privacy Policy", "Terms & Conditions", "Cookie Policy"].map(
              (label) => (
                <a
                  href="#"
                  className="text-neutral-400 hover:text-lime-600 focus:text-lime-600 transition-colors duration-300"
                  key={label}
                >
                  {label}
                </a>
              ),
            )}
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
