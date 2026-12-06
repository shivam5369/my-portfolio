import { motion, useScroll, useTransform } from 'motion/react';
import { Printer, Mail, Github, Linkedin, Phone } from 'lucide-react';
import { useRef } from 'react';
import { Button } from './ui/button';
import profileImage from '../assets/shivam-saini.jpg';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
    layoutEffect: false,
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: y1, willChange: 'transform' }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          style={{ y: y2, willChange: 'transform' }}
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-secondary/15 rounded-full blur-[120px]"
        />
      </div>

      <motion.div
        style={{ opacity, willChange: 'opacity, transform' }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-primary font-medium mb-2">Hello, I&apos;m</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-white to-secondary bg-clip-text text-transparent mb-4">
                Shivam Saini
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <p className="text-xl sm:text-2xl text-foreground/90 font-medium">
                Aspiring AI Engineer
              </p>
              <p className="text-xl sm:text-2xl text-foreground/90 font-medium">
                LLM, Graph RAG &amp; ML Developer
              </p>
              <p className="text-xl sm:text-2xl text-foreground/90 font-medium">
                Full-Stack MERN Developer
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-foreground/70 text-lg max-w-xl leading-relaxed"
            >
              B.Tech CSE (AI &amp; ML) student at Vellore Institute of Technology (2027), building practical and scalable AI-powered systems, knowledge graphs, and full-stack web applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              <Button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="bg-primary hover:bg-primary/90 text-white px-6 py-6 rounded-xl shadow-lg shadow-primary/30 group"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>

              <Button
                type="button"
                onClick={() => (window.location.href = 'tel:+919226358063')}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white px-6 py-6 rounded-xl group"
              >
                <Phone className="mr-2 h-5 w-5" />
                +91 9226358063
              </Button>

              <Button
                type="button"
                onClick={() => window.open('https://github.com/shivam5369', '_blank', 'noopener,noreferrer')}
                className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-6 rounded-xl shadow-lg shadow-gray-500/20 group"
              >
                <Github className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                GitHub
              </Button>

              <Button
                type="button"
                onClick={() => window.open('https://www.linkedin.com/in/shivam-saini-0b9396230/', '_blank', 'noopener,noreferrer')}
                className="bg-[#0077b5] hover:bg-[#0077b5]/90 text-white px-6 py-6 rounded-xl shadow-lg shadow-[#0077b5]/30 group"
              >
                <Linkedin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                LinkedIn
              </Button>

              <Button
                type="button"
                onClick={() => window.print()}
                variant="outline"
                className="glass border-white/20 text-foreground hover:bg-white/10 px-6 py-6 rounded-xl group no-print"
              >
                <Printer className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Save PDF
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side - Profile image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative perspective-1000 max-w-md mx-auto lg:ml-auto w-full"
          >
            <motion.div
              animate={{
                y: [0, -16, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-2xl opacity-30" />
              <div className="relative glass-heavy rounded-3xl p-2 shadow-2xl">
                <img
                  src={profileImage}
                  alt="Shivam Saini"
                  className="w-full h-auto rounded-2xl object-cover object-top aspect-[637/720]"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 4, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <p className="text-sm font-medium">🤖 AI &amp; Graph RAG</p>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -4, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <p className="text-sm font-medium">⚡ MERN &amp; ML</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
