import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Cloud, Brain, Code2 } from 'lucide-react';
import { Badge } from './ui/badge';

export function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const certifications = [
    {
      icon: Cloud,
      title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
      issuer: 'Oracle',
      description:
        'Certified in AI, machine learning, and generative AI foundations on Oracle Cloud Infrastructure.',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: Brain,
      title: 'Introduction to Large Language Models (LLMs)',
      issuer: 'NPTEL · 12-Week Course (Jul–Oct 2025)',
      description:
        'Completed 12-week technical coursework covering LLM architectures, attention mechanisms, and generative modeling.',
      color: 'from-primary to-cyan-500',
    },
    {
      icon: Cloud,
      title: 'AWS Academy Graduate – Cloud Architecting',
      issuer: 'Amazon Web Services Training and Certification',
      description:
        'Trained in designing resilient, high-performing, and scalable cloud architectures on AWS.',
      color: 'from-amber-500 to-secondary',
    },
    {
      icon: Cloud,
      title: 'AWS Academy Graduate – Cloud Foundations',
      issuer: 'Amazon Web Services Training and Certification',
      description:
        'Grounded in core AWS cloud concepts, compute, storage, networking, security, and pricing models.',
      color: 'from-blue-500 to-primary',
    },
  ];

  return (
    <section
      id="certifications"
      ref={ref}
      className="py-20 lg:py-32 relative overflow-hidden bg-gradient-to-b from-transparent via-secondary/5 to-transparent"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Certifications
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Verified credentials in Cloud Infrastructure, AWS Architecture, and Large Language Models
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="perspective-1000 group"
            >
              <div className="relative glass rounded-3xl p-8 h-full overflow-hidden preserve-3d hover:shadow-2xl transition-all duration-300">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-5`}
                />

                <div className="relative z-10 space-y-4 pr-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg`}
                    >
                      <cert.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold leading-snug">{cert.title}</h3>
                    <Badge variant="outline" className="border-primary text-primary whitespace-normal text-left">
                      {cert.issuer}
                    </Badge>
                  </div>

                  <p className="text-foreground/70 text-sm leading-relaxed">{cert.description}</p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.1 }}
                  className="absolute top-5 right-5"
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg`}
                  >
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
            <Code2 className="w-5 h-5 text-primary" />
            <span className="text-foreground/75 text-sm">
              4 industry-recognized credentials across Cloud &amp; Generative AI
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
