import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { GraduationCap, School, Brain, Layers } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const cards = [
    {
      icon: GraduationCap,
      title: 'B.Tech CSE (AI & ML)',
      description:
        'Pursuing Bachelor of Technology in Computer Science and Engineering (Specialization in AI & ML) at Vellore Institute of Technology (2027).',
      color: 'from-primary to-primary/50',
    },
    {
      icon: School,
      title: 'Academic Foundation',
      description:
        "Completed Class 12 at Navy Children's School, Goa (2023), building strong analytical and problem-solving fundamentals.",
      color: 'from-secondary to-secondary/50',
    },
    {
      icon: Brain,
      title: 'LLM & Graph RAG Systems',
      description:
        'Hands-on experience developing Graph RAG pipelines with Neo4j, LangChain, OpenAI, Cohere, and Pinecone for real-time retrieval.',
      color: 'from-primary to-secondary',
    },
    {
      icon: Layers,
      title: 'Full-Stack & Systems',
      description:
        'Building practical full-stack applications with the MERN stack alongside C++17 and Python AI-driven systems.',
      color: 'from-secondary to-primary',
    },
  ];

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Aspiring AI Engineer focused on machine learning, RAG systems, and scalable full-stack delivery
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="relative group perspective-1000"
            >
              <div className="relative glass rounded-2xl p-8 h-full overflow-hidden preserve-3d transition-all duration-300 group-hover:border-primary/50">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} mb-4`}
                >
                  <card.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-semibold mb-3 text-foreground">{card.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{card.description}</p>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          <div className="glass rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
            <div className="relative z-10">
              <h3 className="text-3xl font-semibold mb-6 text-center">Profile Summary</h3>
              <p className="text-foreground/80 max-w-4xl mx-auto leading-relaxed text-center text-lg">
                Aspiring AI Engineer with strong foundations in machine learning, deep learning, and intelligent data-driven systems. Experienced in building ML models, recommendation systems, and RAG applications using Python and modern AI frameworks, while also developing full-stack applications with the MERN stack to deliver practical, scalable AI-powered solutions.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
