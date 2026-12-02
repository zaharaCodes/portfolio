
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { info } from '../data/info';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const socialLinks = [
    {
      icon: <FiMail size={20} />,
      label: 'Email',
      href: `mailto:${info.email}`,
      value: info.email,
      color: '#f97316',
    },
    {
      icon: <FiGithub size={20} />,
      label: 'GitHub',
      href: info.github,
      value: 'github.com/zaharaCodes',
      color: '#a78bfa',
    },
    {
      icon: <FiLinkedin size={20} />,
      label: 'LinkedIn',
      href: info.linkedin,
      value: 'linkedin.com/in/fathima-zahara525',
      color: '#38bdf8',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gray-900/30">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
              Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto rounded-full mb-4" />
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="space-y-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:bg-gray-800 transition-all group"
                style={{ '--hover-color': social.color }}
                whileHover={{ x: 6 }}
              >
                <div
                  className="p-2 rounded-lg transition-all"
                  style={{ background: social.color + '20', color: social.color }}
                >
                  {social.icon}
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">
                    {social.label}
                  </div>
                  <div className="text-gray-300 text-sm group-hover:text-white transition-colors">
                    {social.value}
                  </div>
                </div>
                <div className="ml-auto text-gray-600 group-hover:text-gray-400 transition-colors">
                  →
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
