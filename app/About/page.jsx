import React from 'react'
import Hero from './comp/Hero'
import ExperienceStats from './comp/Experience'
import SkillsSection from './comp/skillSec'
import Testimonials from './comp/review'
import WorkProcess from './comp/workProcess'
import CaseStudies from './comp/caseStaduies'
import CallToAction from './comp/CTA'

const page = () => {
  return (
    <div>
      <Hero/>
      <ExperienceStats/>
      <SkillsSection/>
      <Testimonials/>
      <WorkProcess/>
      <CaseStudies/>
      <CallToAction/>
    </div>
  )
}

export default page