import React from 'react'
import ExperiencePage from './comp/section'
import Expertise from './comp/section1'
import SkillsAchievements from './comp/section2'
import PortfolioStats from './../Portfolio/comp/section3';
import PortfolioCTA from '../Experience/comp/CTA';


const page = () => {
  return (
    <div>
      <ExperiencePage/>
      <Expertise/>
      <SkillsAchievements/>
      <PortfolioStats/>
      <PortfolioCTA/>
    </div>
  )
}

export default page