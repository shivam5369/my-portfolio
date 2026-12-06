import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/shivam5369', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/shivam-saini-0b9396230/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:shivamsaini76203@gmail.com', label: 'Email' },
    { icon: Phone, href: 'tel:+919226358063', label: 'Phone' },
  ];

  return (
    <footer className="relative py-12 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <div className="flex justify-center gap-6">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -3, scale: 1.1 }}
                className="text-foreground/60 hover:text-primary transition-colors"
              >
                <link.icon className="w-6 h-6" />
                <span className="sr-only">{link.label}</span>
              </motion.a>
            ))}
          </div>

          <div className="text-foreground/60 text-sm">
            &copy; {currentYear} Shivam Saini. All rights reserved.
          </div>

          <div>
            <p className="text-foreground/50 text-xs">
              Built with React, Tailwind CSS, and Motion
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
