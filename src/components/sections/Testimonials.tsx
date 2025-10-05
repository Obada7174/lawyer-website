'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useI18n } from '@/i18n/context';

export default function Testimonials() {
  const { t } = useI18n();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, rotateY: -90, scale: 0.8 },
    visible: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex gap-1">
      {[...Array(rating)].map((_, i) => (
        <motion.svg
          key={i}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: i * 0.1, type: 'spring' }}
          className="w-5 h-5 text-[var(--secondary)]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </motion.svg>
      ))}
    </div>
  );

  return (
    <section id="testimonials" className="py-20 md:py-32 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(45deg, var(--primary) 25%, transparent 25%, transparent 75%, var(--accent) 75%, var(--accent)),
                              linear-gradient(45deg, var(--primary) 25%, transparent 25%, transparent 75%, var(--accent) 75%, var(--accent))`,
            backgroundSize: '60px 60px',
            backgroundPosition: '0 0, 30px 30px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">{t.testimonials.title}</span>
          </h2>
          <p className="text-xl text-[var(--muted)] max-w-2xl mx-auto">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        {/* Testimonials - Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr"
        >
          {t.testimonials.items.map((testimonial, index) => {
            // Create a varied layout pattern
            const isLarge = index === 0 || index === 3;
            const spanClass = isLarge ? 'md:col-span-2 md:row-span-2' : '';

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`${spanClass} relative`}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
              >
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`
                    h-full p-6 lg:p-8
                    bg-[var(--card-bg)]
                    border-2 border-[var(--border)]
                    rounded-3xl
                    shadow-lg hover:shadow-2xl
                    transition-all duration-300
                    relative overflow-hidden
                    ${isLarge ? 'flex flex-col justify-between' : ''}
                  `}
                >
                  {/* Quote Icon Background */}
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.2 : 1,
                      opacity: hoveredIndex === index ? 0.1 : 0.05,
                    }}
                    className="absolute top-4 right-4 text-[var(--primary)]"
                  >
                    <svg className="w-16 h-16 lg:w-24 lg:h-24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </motion.div>

                  <div className="relative z-10">
                    {/* Rating */}
                    <div className="mb-4">
                      <StarRating rating={testimonial.rating} />
                    </div>

                    {/* Content */}
                    <p className={`text-[var(--foreground)] mb-6 leading-relaxed ${isLarge ? 'text-lg' : 'text-base'}`}>
                      {testimonial.content}
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center gap-4 relative z-10">
                    {/* Avatar */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white font-bold text-lg shadow-lg"
                    >
                      {testimonial.name.charAt(0)}
                    </motion.div>

                    <div>
                      <h4 className="font-bold text-[var(--foreground)]">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-[var(--muted)]">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <motion.div
                    animate={{
                      rotate: hoveredIndex === index ? 180 : 0,
                    }}
                    transition={{ duration: 0.6 }}
                    className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-[var(--primary)]/10 to-transparent rounded-tl-full"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 hidden lg:block">
          <motion.div
            animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 backdrop-blur-sm"
          />
        </div>
        <div className="absolute bottom-1/4 right-10 hidden lg:block">
          <motion.div
            animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--secondary)]/20 to-[var(--primary)]/20 backdrop-blur-sm"
          />
        </div>
      </div>
    </section>
  );
}
