import React from 'react'
import { motion } from 'framer-motion'

const FeatureSection = () => {
  return (
    <div className='w-1/2 p-2 m-auto min-h-30 bg-red-300'>
        <p >
            features
        </p>
        <div className='grid gap-2 w-full h-100 grid-cols-5'> 
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className='col-span-2 rounded h-full bg-black'>

          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className='col-span-3 rounded h-full bg-black/10'>

          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className='col-span-3 rounded h-full bg-black/30'>
            
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className='col-span-2 rounded h-full bg-black/50'>

          </motion.div>
        </div>
    </div>
  )
}

export default FeatureSection