import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Github, Network, Cpu, MessageSquareText, BookOpen, Wallet, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: 'FinMax',
      subtitle: 'AI-Powered Personal Finance & Budget Platform',
      icon: Wallet,
      highlights: [
        'Built a full-stack personal finance web and mobile platform (React 18, TypeScript, Supabase, React Native) with real-time expense tracking, category budgets, bill reminders, and an interactive Loan/EMI calculator.',
        'Engineered an explainable client-side Statistical AI Insights engine (IQR Tukey fence, Z-score anomaly detection, MoM trends, and priority scoring) plus an in-browser PDF/CSV bank statement parser with SHA-256 deduplication.',
        'Implemented Split Kro group expense splitting with greedy debt simplification to minimize peer-to-peer settlements, deployed on Vercel with Supabase Auth and Google OAuth.',
      ],
      tech: ['React 18', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Statistical AI', 'pdf.js', 'React Native', 'Vercel'],
      gradient: 'from-cyan-500 to-teal-500',
      liveUrl: 'https://finmax-five.vercel.app/',
      githubUrl: 'https://github.com/shivam5369/FinMax',
    },
    {
      title: 'Graph RAG',
      subtitle: 'Real-Time Knowledge Graph QA System',
      icon: Network,
      highlights: [
        'Developed a PDF-to-Neo4j pipeline that converts documents into a knowledge graph for real-time natural language QA.',
        "Used LangChain's LLMGraphTransformer to extract entities and relationships, plus Neo4jVector with OpenAI embeddings for hybrid semantic and keyword retrieval.",
        'Built a Streamlit interface for uploads and queries, with GPT-4o generating Cypher queries to retrieve graph-based answers.',
      ],
      tech: ['Python', 'Neo4j', 'Neo4jVector', 'LangChain', 'GPT-4o', 'Cypher', 'Streamlit'],
      gradient: 'from-primary to-cyan-500',
    },
    {
      title: 'AAFR',
      subtitle: 'Adaptive Application-Layer Forwarding Runtime',
      icon: Cpu,
      highlights: [
        'Developed an adaptive network routing framework in C++17 integrating network monitoring, multiple routing algorithms, and runtime decision-making.',
        'Captured network-state telemetry using TShark and integrated AI routing recommendations via a Python model worker with confidence evaluation and stability controls.',
        'Worked with Dijkstra, A*, Bellman-Ford, ACO, PSO, GA, ABC, GWO, Firefly, and WOA.',
      ],
      tech: ['C++17', 'Python', 'TShark', 'AI Worker', 'Dijkstra / A*', 'Metaheuristics'],
      gradient: 'from-secondary to-amber-500',
    },
    {
      title: 'RagChatBot',
      subtitle: 'Retrieval-Augmented Generation',
      icon: MessageSquareText,
      highlights: [
        'Built a RAG-based document question-answering system that processes PDF documents into searchable embeddings.',
        'Retrieves relevant context using Cohere and Pinecone and generates grounded answers through an interactive Streamlit interface.',
      ],
      tech: ['Python', 'Cohere', 'Pinecone', 'RAG', 'PDF QA', 'Streamlit'],
      gradient: 'from-purple-500 to-indigo-600',
    },
    {
      title: 'Book Recommender AI',
      subtitle: 'Sentiment-Augmented Machine Learning System',
      icon: BookOpen,
      highlights: [
        'Built a personalized book recommendation system by processing a dataset of over 6,000 user reviews for data quality and model readiness.',
        'Applied sentiment analysis to 5,000 reviews and benchmarked against a baseline model, achieving a 15% improvement in recommendation accuracy.',
      ],
      tech: ['Python', 'Scikit-learn', 'Sentiment Analysis', 'Pandas', 'NumPy', '+15% Accuracy'],
      gradient: 'from-emerald-500 to-primary',
    },
  ];

  return (
    <section id="projects" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Key engineering work across FinTech platforms, Knowledge Graphs, adaptive routing runtimes, RAG chatbots, and recommendation ML
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="perspective-1000 group"
            >
              <motion.div
                whileHover={{
                  rotateY: hoveredIndex === index ? 3 : 0,
                  rotateX: hoveredIndex === index ? -3 : 0,
                  scale: 1.02,
                }}
                transition={{ duration: 0.3 }}
                className="relative glass rounded-2xl overflow-hidden h-full preserve-3d shadow-xl flex flex-col"
              >
                {/* Gradient header */}
                <div className={`h-36 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex-shrink-0`}>
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.15 : 1,
                      rotate: hoveredIndex === index ? 8 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)]"
                  />

                  <div className="absolute inset-0 flex items-center justify-between px-6">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-white/80 font-semibold">
                        Project 0{index + 1}
                      </span>
                      <h3 className="text-2xl font-bold text-white mt-1">{project.title}</h3>
                      <p className="text-sm text-white/85">{project.subtitle}</p>
                    </div>
                    <motion.div
                      animate={{ scale: hoveredIndex === index ? 1.15 : 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-14 h-14 rounded-2xl bg-black/20 backdrop-blur-md flex items-center justify-center border border-white/20"
                    >
                      <project.icon className="w-7 h-7 text-white" />
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5 flex-1 flex flex-col">
                  <ul className="space-y-2.5 text-sm text-foreground/75 leading-relaxed flex-1 list-disc pl-5">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-muted text-foreground/90 hover:bg-primary hover:text-white transition-colors duration-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {('liveUrl' in project || 'githubUrl' in project) && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {'liveUrl' in project && project.liveUrl && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => window.open(project.liveUrl, '_blank', 'noopener,noreferrer')}
                          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg"
                        >
                          <ExternalLink className="mr-1.5 h-4 w-4" />
                          Live Demo
                        </Button>
                      )}
                      {'githubUrl' in project && project.githubUrl && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(project.githubUrl, '_blank', 'noopener,noreferrer')}
                          className="border-primary/40 text-foreground hover:bg-primary/10 rounded-lg"
                        >
                          <Github className="mr-1.5 h-4 w-4" />
                          Source Code
                        </Button>
                      )}
                    </div>
                  )}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  className={`absolute inset-0 border-2 border-transparent bg-gradient-to-r ${project.gradient} rounded-2xl -z-10 blur-sm`}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button
            type="button"
            onClick={() => window.open('https://github.com/shivam5369', '_blank', 'noopener,noreferrer')}
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-lg group rounded-xl"
          >
            <Github className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            Explore More on GitHub (shivam5369)
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
