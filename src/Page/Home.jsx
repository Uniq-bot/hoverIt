import React from 'react'
import HeroSection from '../components/Home/HeroSection'
import IconBg from '../components/Home/IconBg'
import FeatureSection from '../components/Home/FeatureSection'

const Home = () => {
  return (
    <div className='w-full min-h-screen relative'>
        <div className='w-full min-h-screen bg-black/70 relative z-10'>
          <HeroSection />
          <FeatureSection />
        </div>
        <IconBg />
    </div>
  )
}

export default Home