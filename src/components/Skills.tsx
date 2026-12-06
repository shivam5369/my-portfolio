import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Brain, Network, Cpu, Code, Database, Wrench } from 'lucide-react';
import { Badge } from './ui/badge';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillGroups = [
    {
      icon: Brain,
      name: 'LLM & AI Systems',
      description: 'End-to-end generative AI & retrieval orchestration',
      items: ['LLMs', 'Generative AI', 'OpenAI', 'Prompt Engineering', 'LangChain', 'LangGraph', 'RAG', 'Graph RAG', 'LLMGraphTransformer', 'Vector Databases'],
      color: 'from-purple-500 to-pink-500',
      delay: 0,
    },
    {
      icon: Network,
      name: 'Knowledge Graph & Retrieval',
      description: 'Hybrid semantic, keyword & graph-grounded search',
      items: ['Neo4j', 'Neo4jVector', 'Knowledge Graphs', 'Hybrid Search', 'Semantic Search', 'Cypher', 'Pinecone', 'Cohere'],
      color: 'from-primary to-cyan-500',
      delay: 0.1,
    },
    {
      icon: Cpu,
      name: 'ML, Vision & Deployment',
      description: 'Training, evaluation, and rapid model serving',
      items: ['PyTorch', 'Scikit-learn', 'YOLO', 'Model Evaluation', 'Streamlit', 'Flask'],
      color: 'from-blue-500 to-primary',
      delay: 0.2,
    },
    {
      icon: Code,
      name: 'Languages & MERN Stack',
      description: 'Core programming and full-stack web engineering',
      items: ['Python', 'Java', 'C++17', 'SQL', 'MongoDB', 'Express.js', 'React.js', 'Node.js'],
      color: 'from-secondary to-red-500',
      delay: 0.3,
    },
    {
      icon: Database,
      name: 'Data Engineering & Analytics',
      description: 'Scraping, ETL pipelines, and exploratory visualization',
      items: ['Scrapy', 'SQLAlchemy', 'PostgreSQL', 'Twisted', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Annotation'],
      color: 'from-green-500 to-primary',
      delay: 0.4,
    },
    {
      icon: Wrench,
      name: 'Tools & Platforms',
      description: 'Version control, containers, and network telemetry',
      items: ['Git', 'Docker (Basic)', 'TShark'],
      color: 'from-amber-500 to-secondary',
      delay: 0.5,
    },
  ];

  return (
    <section id="skills" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Skills &amp; Expertise
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Technical stack across AI engineering, knowledge graphs, data pipelines, and full-stack development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((skill) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: skill.delay }}
              whileHover={{
                y: -12,
                rotateY: 8,
                rotateX: 4,
                scale: 1.02,
                transition: { duration: 0.35, ease: 'easeOut' },
              }}
              className="perspective-1000 group"
            >
              <div className="relative glass rounded-3xl p-8 h-full preserve-3d transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(20,184,166,0.2)] overflow-hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.15 }}
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} transition-opacity duration-500`}
                />

                <motion.div
                  whileHover={{
                    rotateY: [0, 15, -15, 0],
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                  className="relative z-10"
                >
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} mb-5 shadow-xl`}
                  >
                    <skill.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold mb-2 text-foreground">{skill.name}</h3>
                  <p className="text-foreground/65 text-sm mb-5">{skill.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="bg-white/10 text-foreground/90 border border-white/10 hover:bg-primary hover:text-white transition-colors duration-200"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div
                  className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${skill.color} group-hover:w-full transition-all duration-500`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-2xl px-8 py-4 border border-primary/20">
            <p className="text-foreground/80">
              <span className="font-semibold text-primary">Practical AI Engineering</span> from data ingestion &amp; retrieval pipelines to production web interfaces
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
