import React from 'react'
import { HeroSection } from './comp/Hero'
import { ServicesSection } from './comp/serviceSection'
import { ProcessSection } from './comp/process'
import { TestimonialsSection } from './comp/Testimonials';
import ServiceCTA from './comp/CTA';


const page = () => {
  return (
    <div>
      <HeroSection/>
      <ServicesSection/>
      <ProcessSection/>
      <TestimonialsSection/>
      <ServiceCTA/>
    </div>
  )
}

export default page
