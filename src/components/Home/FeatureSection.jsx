import React from 'react'
import { motion } from 'framer-motion'

const FeatureCard = ({ component }) => {
  return (
    <div className="h-full overflow-hidden rounded-lg border border-neutral-200 bg-white">
      {component}
    </div>
  )
}

const FeatureImage = ({ src, alt}) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-hidden">
        <img 
          src={src} 
          alt={alt}
          className="h-full w-full object-cover"
        />
      </div>
    
    </div>
  )
}

const Features = () => {
  return (
    <section className="mx-auto max-w-3xl px-6 py-5">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-2 text-3xl font-medium"
      >
        features
      </motion.h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="md:col-span-2"
        >
          <FeatureCard
            component={
              <FeatureImage
                src="/images/feature1.png"
                alt="open source"
                label="open source"
                
              />
            }
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="md:col-span-3"
        >
          <FeatureCard
            component={
              <FeatureImage
                src="/images/feature2.png"
                alt="customize"
                label="customize"
                description="easy to customize and modify."
              />
            }
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="md:col-span-3"
        >
          <FeatureCard
            component={
              <FeatureImage
                src="/images/feature2.png"
                alt="feel the svg"
                label="feel the svg"
                description="motion-first icons with intent, not decoration."
              />
            }
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="md:col-span-2"
        >
          <FeatureCard
            component={
              <FeatureImage
                src="/images/feature1.png"
                alt="motion first"
                label="motion first"
                description="every icon is designed with motion as a feature, not an afterthought."
              />
            }
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Features