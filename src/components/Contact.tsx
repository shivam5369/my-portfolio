import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, Github, Linkedin, Send, MapPin, Phone, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const emailAddress = 'shivamsaini76203@gmail.com';
  const phoneNumber = '+91 9226358063';

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success(`${label} copied: ${value}`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.info(`${label}: ${value}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    toast.success('Opening your email client with your message...');
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/shivam5369',
      color: 'hover:text-white',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shivam-saini-0b9396230/',
      color: 'hover:text-blue-400',
    },
    {
      icon: Mail,
      label: 'Email',
      href: `mailto:${emailAddress}`,
      color: 'hover:text-primary',
    },
    {
      icon: Phone,
      label: 'Call',
      href: 'tel:+919226358063',
      color: 'hover:text-secondary',
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: emailAddress,
      href: `mailto:${emailAddress}`,
      copyable: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: phoneNumber,
      href: 'tel:+919226358063',
      copyable: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India',
      href: undefined,
      copyable: false,
    },
  ];

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -45, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Interested in AI engineering projects, software collaborations, or connecting directly? Reach out anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="glass-heavy rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label htmlFor="name" className="block mb-2 text-foreground font-medium">
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="bg-input-background border-border focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-foreground font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    required
                    className="bg-input-background border-border focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-foreground font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message..."
                    required
                    rows={6}
                    className="bg-input-background border-border focus:border-primary transition-colors resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white py-6 group rounded-xl"
                >
                  <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  Compose Email
                </Button>
              </form>
            </motion.div>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.45 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center justify-between gap-4 p-4 glass rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-foreground/60">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-foreground font-medium hover:text-primary transition-colors truncate block"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium truncate">{info.value}</p>
                      )}
                    </div>
                  </div>

                  {info.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(info.label, info.value)}
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-primary/20 text-foreground/70 hover:text-primary transition-colors flex-shrink-0"
                      aria-label={`Copy ${info.label}`}
                    >
                      {copiedField === info.label ? (
                        <Check className="w-4 h-4 text-primary" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </motion.div>
              ))}
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Connect With Me</h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.08 }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className={`flex items-center gap-3 p-4 glass rounded-xl hover:shadow-lg transition-all duration-300 group ${social.color}`}
                  >
                    <social.icon className="w-6 h-6 text-foreground/70 group-hover:scale-110 transition-transform" />
                    <span className="text-foreground/80 group-hover:text-foreground font-medium">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <p className="text-lg font-medium">B.Tech CSE (AI &amp; ML) · VIT &apos;27</p>
              </div>
              <p className="text-foreground/70 text-sm">
                Direct phone: +91 9226358063 &middot; shivamsaini76203@gmail.com
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
