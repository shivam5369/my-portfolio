import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const timeline = [
    {
      year: '2027',
      title: 'Vellore Institute of Technology',
      subtitle: 'Bachelor of Technology in Computer Science and Engineering',
      description:
        'Branch: Computer Science and Engineering – Specialization in Artificial Intelligence and Machine Learning.',
      location: 'Andhra Pradesh, India',
      icon: GraduationCap,
    },
    {
      year: '2023',
      title: "Navy Children's School",
      subtitle: 'Class 12',
      description: 'Completed senior secondary schooling with strong foundation in mathematics and sciences.',
      location: 'Goa, India',
      icon: BookOpen,
    },
  ];

  return (
    <section id="education" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Education
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Academic path in Computer Science, Artificial Intelligence, and Machine Learning
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-primary hidden lg:block" />

          <div className="space-y-12 lg:space-y-20">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="flex-1 w-full glass rounded-2xl p-8 group hover:border-secondary/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                          index % 2 === 0 ? 'from-primary to-primary/50' : 'from-secondary to-secondary/50'
                        } flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {item.year}
                      </div>
                      <h3 className="text-2xl font-semibold">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-foreground font-medium mb-2">{item.subtitle}</p>
                  <p className="text-foreground/70 leading-relaxed mb-4">{item.description}</p>
                  <div
                    className={`inline-block bg-gradient-to-r ${
                      index % 2 === 0 ? 'from-primary/20 to-primary/5' : 'from-secondary/20 to-secondary/5'
                    } px-4 py-2 rounded-lg border ${
                      index % 2 === 0 ? 'border-primary/30' : 'border-secondary/30'
                    }`}
                  >
                    <p className="text-sm">📍 {item.location}</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                  className="hidden lg:block flex-shrink-0 relative z-10"
                >
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                      index % 2 === 0 ? 'from-primary to-primary/50' : 'from-secondary to-secondary/50'
                    } border-4 border-background shadow-lg`}
                  />
                </motion.div>

                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: 'VIT University (2027)',
              description: 'B.Tech CSE — Specialization in AI & ML',
              icon: '🎓',
            },
            {
              title: '+15% ML Accuracy Lift',
              description: 'Sentiment-Augmented Book Recommender AI',
              icon: '📈',
            },
            {
              title: 'Full-Stack + AI',
              description: 'Python, C++17, LangChain, Neo4j & MERN',
              icon: '💻',
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-8 text-center group hover:border-primary/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
              <p className="text-foreground/70 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
