"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Github, Mail } from "lucide-react";

// Animation variants to reuse (Clean Code)
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const socialContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.5,
    },
  },
};

const socialIconVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.1 } },
};

// 1. Create an array of objects linking the Icon to your personal URL
const socialLinks = [
  {
    name: "Email",
    icon: Mail,
    url: "mailto:pavithmadushan@gmail.com",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/pavith-rajapaksha-275b671b2/", // Replace with your link
  },
  {
    name: "Github",
    icon: Github,
    url: "https://github.com/PavithMadushan", // Replace with your link
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://web.facebook.com/pavith.madushan.1/", // Replace with your link
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/pavithmadushan/?hl=en", // Replace with your link
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="container flex min-h-[calc(100vh-4rem)] flex-col-reverse items-center justify-center gap-12 py-12 md:flex-row md:justify-between lg:py-20"
    >
      {/* LEFT SIDE: Text Content */}
      <motion.div
        className="flex flex-1 flex-col items-center text-center md:items-start md:text-left lg:translate-x-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.span
          variants={fadeInUp}
          className="text-lg font-semibold text-primary"
        >
          Hi I am ,
        </motion.span>

        <motion.h1
          className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.045,
              },
            },
          }}
        >
          {"Pavith Rajapaksha".split("").map((char, index) => (
            <motion.span
              key={index}
              className="inline-block"
              variants={{
                hidden: {
                  opacity: 0,
                  x: 25,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: 0.45,
                    ease: "easeOut",
                  },
                },
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.h2
          variants={fadeInUp}
          className="mt-2 text-3xl font-extrabold text-primary sm:text-5xl md:text-7xl"
        >
          Software
        </motion.h2>

        <motion.h2
          variants={fadeInUp}
          className="ml-0 text-3xl font-extrabold text-foreground sm:text-5xl md:ml-20 md:text-7xl"
        >
          Engineer
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mt-6 max-w-lg text-muted-foreground"
        >
          An innovative Software Engineer who transforms ideas into impactful
          digital solutions through creative thinking, clean code, and modern
          technologies.
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-8 flex gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-orange-600">
            <a href="mailto:pavithmadushan@gmail.com?subject=Hiring%20Inquiry">
              Hire Me
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Contact</a>
          </Button>
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE: Image & Socials */}
      <motion.div
        className="flex flex-1 flex-col items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative h-64 w-64 md:h-80 md:w-80 lg:h-96 lg:w-96">
          {/* Replace this src with your actual image path later */}
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 bg-muted overflow-hidden">
            {/* Placeholder for your photo */}
            <Image
              src="/hero-placeholder.jpg"
              alt="Pavith Rajapaksha"
              fill
              className="object-cover object-[center_30%]"
              priority
            />
          </div>

          {/* Decorative Circle behind (optional) */}
          <div className="absolute -inset-4 -z-10 rounded-full border border-border" />
        </div>

        {/* Animated Social Icons */}
        <motion.div
          className="mt-8 flex items-center justify-center gap-8"
          variants={socialContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target={social.name === "Email" ? undefined : "_blank"}
              rel={social.name === "Email" ? undefined : "noopener noreferrer"}
              aria-label={social.name}
              title={social.name}
              variants={socialIconVariants}
              whileHover={{
                scale: 1.2,
                y: -4,
                color: "var(--primary)",
              }}
              whileTap={{ scale: 0.9 }}
              className="flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors"
            >
              <social.icon className="h-6 w-6 shrink-0" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
