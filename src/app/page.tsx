"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, LayoutTemplate, Smartphone, Layers, PenTool, MousePointer2, GraduationCap, Briefcase, ExternalLink, MapPin, Phone, Mail, Code2, Award } from "lucide-react";
import resumeData from "@/data/resume.json";

const highlightTechTerms = (text: string) => {
  const terms = ['Figma', 'prototypes', 'wireframes', 'design systems', 'user research', 'personas', 'user flows', 'UI/UX'];
  const regex = new RegExp(`(${terms.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? <span key={i} className="text-neon font-medium drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]">{part}</span> : part
  );
};

export default function Home() {
  const { name, profile, profileImage, contact, experience, education, skills, certificates, location } = resumeData;
  const title = "Junior UI/UX Designer & Informatics Student";

  return (
    <main>
      {/* Hero Section */}
      <section
        className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 relative"
      >
        <div className="container mx-auto flex flex-col items-center text-center gap-6 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-zinc-800 shadow-[0_0_20px_rgba(6,182,212,0.2)] mb-4 bg-zinc-900 flex items-center justify-center relative"
          >
            {profileImage ? (
              <Image
                src={profileImage}
                alt={name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <PenTool className="w-12 h-12 md:w-16 md:h-16 text-zinc-600" />
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 drop-shadow-sm py-4"
          >
            {name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-xl md:text-2xl text-neon max-w-2xl font-light tracking-wide"
          >
            {title}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-8 relative"
          >
            <div className="absolute inset-0 bg-neon/20 blur-xl rounded-full"></div>
            <a href="#contact" className="relative glass px-8 py-4 rounded-full flex items-center gap-3 text-zinc-100 font-medium hover:bg-white/10 hover:border-neon/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 group">
              Get in Touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center py-24 px-6 bg-zinc-900/40 border-t border-zinc-800/50"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4"
          >
            <span className="text-neon">01.</span> About Me
            <div className="h-[1px] flex-1 bg-zinc-800 ml-4 max-w-xs"></div>
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Side */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-zinc-300 text-lg leading-relaxed tracking-wide font-light"
            >
              <p>{profile}</p>
              <p>
                My design journey is driven by a passion for solving user problems through clean aesthetics and clear navigation. The technical foundation I&apos;m acquiring helps me collaborate seamlessly with developers, bridging the gap between design concepts and functioning products.
              </p>
            </motion.div>

            {/* Graphic Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-full aspect-square md:aspect-video lg:aspect-square flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-neon/10 to-gold/5 rounded-3xl backdrop-blur-3xl shadow-2xl skew-y-3"></div>

              {/* Abstract Wireframe Graphic */}
              <div className="relative w-[80%] max-w-[320px] h-auto aspect-[4/5] glass rounded-2xl border border-zinc-700/50 p-6 flex flex-col gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden hover:border-zinc-500/50 transition-colors duration-500 z-10 bg-zinc-950/80">
                {/* Browser/Window Chrome */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                </div>

                {/* Wireframe Mockup Lines */}
                <div className="w-2/3 h-8 bg-zinc-800/80 rounded-md"></div>

                <div className="flex gap-4 h-32">
                  <div className="flex-1 rounded-md border-2 border-dashed border-zinc-700/50 flex items-center justify-center bg-zinc-900/50 transition-colors hover:bg-zinc-800/50 group">
                    <LayoutTemplate className="text-zinc-600/50 w-8 h-8 group-hover:text-neon/70 transition-colors" />
                  </div>
                  <div className="flex-1 rounded-md border-2 border-dashed border-zinc-700/50 flex items-center justify-center bg-zinc-900/50 transition-colors hover:bg-zinc-800/50 group">
                    <Smartphone className="text-zinc-600/50 w-8 h-8 group-hover:text-gold/70 transition-colors" />
                  </div>
                </div>

                <div className="w-full h-4 bg-zinc-800/60 rounded-sm mt-auto"></div>
                <div className="w-5/6 h-4 bg-zinc-800/60 rounded-sm"></div>
                <div className="w-4/6 h-4 bg-zinc-800/60 rounded-sm"></div>

                {/* Ambient glow inside wireframe */}
                <motion.div
                  animate={{ y: [0, -10, 0], scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-8 -bottom-8 w-32 h-32 bg-neon/10 rounded-full blur-2xl"
                />

                <div className="absolute top-12 -right-4 glass p-3 rounded-xl shadow-xl rotate-12 bg-zinc-900/90 border-zinc-700">
                  <MousePointer2 className="w-6 h-6 text-neon" />
                </div>

                <div className="absolute bottom-16 -left-4 glass p-3 rounded-xl shadow-xl -rotate-6 bg-zinc-900/90 border-zinc-700">
                  <Layers className="w-6 h-6 text-gold" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="min-h-screen flex items-center justify-center py-24 px-6 bg-zinc-900/40 border-t border-zinc-800/50"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4"
          >
            <span className="text-neon"><Briefcase className="w-8 h-8" /></span>
            Experience
            <div className="h-[1px] flex-1 bg-zinc-800 ml-4 max-w-xs"></div>
          </motion.h2>

          <div className="relative border-l border-zinc-800/80 ml-4 md:ml-8 pl-8 md:pl-12 space-y-16 py-4 before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-neon/5 before:via-transparent before:to-transparent">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] md:-left-[57px] top-6 w-5 h-5 rounded-full border-[4px] border-zinc-900 bg-zinc-700 group-hover:bg-neon group-hover:border-neon/30 transition-all duration-300 shadow-[0_0_0_4px_rgba(24,24,27,1)] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] z-10"></div>

                {/* Experience Card */}
                <div className="glass rounded-2xl p-6 md:p-8 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] hover:border-neon/30 group-hover:bg-zinc-900/60 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neon/5 rounded-bl-full transition-colors group-hover:bg-neon/10 pointer-events-none -z-10"></div>

                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-zinc-100 group-hover:text-neon transition-colors duration-300 tracking-wide">{exp.role}</h3>
                      <p className="text-lg text-zinc-400 font-medium mt-1">{exp.company}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <span className="inline-block px-3 py-1 rounded bg-zinc-800/50 text-zinc-300 text-sm font-mono border border-zinc-700/50">{exp.date}</span>
                      <p className="text-zinc-500 text-sm mt-2">{exp.location}</p>
                    </div>
                  </div>

                  <p className="text-zinc-300 leading-relaxed font-light text-[15px] md:text-base">
                    {highlightTechTerms(exp.description)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Skills Section */}
      <section
        id="education"
        className="min-h-screen flex items-center justify-center py-24 px-6 bg-zinc-900/30 border-t border-zinc-800/50"
      >
        <div className="container mx-auto max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4"
          >
            <span className="text-gold"><GraduationCap className="w-8 h-8" /></span>
            Education
            <div className="h-[1px] flex-1 bg-zinc-800 ml-4 max-w-xs"></div>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass rounded-2xl p-8 relative overflow-hidden group hover:border-gold/30 hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_15px_30px_rgba(212,175,55,0.1)] bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 border border-zinc-800/80"
              >
                {/* ID Card / Badge aesthetic embellishments */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] transition-colors duration-500 group-hover:bg-gold/10 pointer-events-none"></div>
                <div className="absolute top-6 right-8 w-12 h-1.5 bg-zinc-800 rounded-full group-hover:bg-gold/40 transition-colors duration-500"></div>
                <div className="absolute top-0 right-1/2 translate-x-1/2 w-20 h-3 bg-zinc-950/80 rounded-b-lg border-b border-x border-zinc-800/50 flex justify-center pb-1 shadow-inner">
                  <div className="w-8 h-[2px] bg-zinc-800 rounded-full mt-1"></div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3 mt-6 group-hover:text-gold transition-colors duration-300 tracking-tight">{edu.school}</h3>

                <div className="flex flex-col gap-1 mb-10">
                  <h4 className="text-lg text-zinc-300 font-medium">{edu.degree}</h4>
                  <p className="text-zinc-500 font-light">{edu.major}</p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-800/50">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors shadow-[0_0_8px_rgba(212,175,55,0)] group-hover:shadow-[0_0_8px_rgba(212,175,55,0.8)]"></div>
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest group-hover:text-zinc-400 transition-colors">Program</span>
                  </div>
                  <span className="px-4 py-1.5 bg-zinc-950/80 rounded-md text-sm font-mono text-zinc-300 border border-zinc-800/80 shadow-inner group-hover:border-gold/30 transition-colors">
                    {edu.years}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-[60vh] flex items-center justify-center py-24 px-6 bg-zinc-950/40 border-t border-zinc-800/50"
      >
        <div className="container mx-auto max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4"
          >
            <span className="text-neon"><Code2 className="w-8 h-8" /></span>
            Technical Skills
            <div className="h-[1px] flex-1 bg-zinc-800 ml-4 max-w-xs"></div>
          </motion.h2>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, borderColor: "rgba(6,182,212,0.5)", backgroundColor: "rgba(6,182,212,0.05)" }}
                className="px-6 py-3 rounded-full bg-zinc-900/50 border border-zinc-800 text-zinc-300 font-medium transition-all duration-300 cursor-default shadow-sm hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        className="min-h-[50vh] flex items-center justify-center py-24 px-6 bg-zinc-900/20 border-t border-zinc-800/50"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4"
          >
            <span className="text-gold"><Award className="w-8 h-8" /></span>
            Certifications
            <div className="h-[1px] flex-1 bg-zinc-800 ml-4 max-w-xs"></div>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass rounded-2xl p-8 border border-zinc-800/80 hover:border-gold/30 transition-all duration-500 group bg-gradient-to-br from-zinc-900/50 to-zinc-950/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-100 mb-4 group-hover:text-gold transition-colors">{cert.title}</h3>
                    <a
                      href={`https://${cert.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-zinc-400 hover:text-neon transition-colors text-sm font-mono break-all"
                    >
                      {cert.url}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gold/5 flex items-center justify-center border border-gold/10 group-hover:bg-gold/10 transition-colors">
                    <Award className="w-6 h-6 text-gold/60" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center py-24 px-6 border-t border-zinc-800/50 relative overflow-hidden bg-zinc-950"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-neon/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        <div className="container mx-auto max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          <div className="text-center lg:text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Let&apos;s Connect</h2>
              <p className="text-zinc-400 mb-10 max-w-md mx-auto lg:mx-0 leading-relaxed">
                I&apos;m currently looking for new opportunities. Whether you have a question, a project in mind, or just want to say hi, I&apos;ll try my best to get back to you!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4 justify-center lg:justify-start text-zinc-300">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                  <MapPin className="w-5 h-5 text-neon" />
                </div>
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-4 justify-center lg:justify-start text-zinc-300">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                  <Phone className="w-5 h-5 text-neon" />
                </div>
                <span>{contact.phone}</span>
              </div>
              <div className="flex items-center gap-4 justify-center lg:justify-start text-zinc-300">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                  <Mail className="w-5 h-5 text-neon" />
                </div>
                <span>{contact.email}</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-1 bg-gradient-to-r from-neon to-gold rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <a
                href={`mailto:${contact.email}`}
                className="relative block w-full px-8 py-6 rounded-2xl bg-zinc-900 border border-zinc-800 text-center text-zinc-100 hover:text-white transition-all duration-300 font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-3 overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neon/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                Say Hello <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="mt-6 text-zinc-500 text-xs italic tracking-widest uppercase">Open for collaborations</p>
          </motion.div>
        </div>

        <footer className="mt-32 w-full pt-12 border-t border-zinc-900 flex flex-col items-center gap-4 z-10">
          <div className="flex items-center gap-8 mb-4 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            {/* Minimalist social/tech logos placeholder concept */}
            <div className="h-6 w-px bg-zinc-800 hidden md:block"></div>
          </div>
          <p className="flex items-center gap-2 text-zinc-500 text-sm">
            Designed & Built by <span className="text-neon animate-pulse text-lg">✦</span>  {name}
          </p>
          <p className="text-[10px] text-zinc-700 font-mono tracking-[0.2em] uppercase">Built with Next.js, Tailwind & Framer Motion</p>
          <div className="mt-8 text-zinc-800 text-[10px] font-light">© {new Date().getFullYear()} All Rights Reserved</div>
        </footer>
      </section>
    </main>
  );
}
