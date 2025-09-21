import React from 'react'
import PortfolioPage from './comp/section1'
import FeaturedProjects from './comp/section2'
import PortfolioCategories from './comp/section4'
import PortfolioProcess from './comp/sectoin5'
import PhotoTextSection from './comp/photoText'
import PortfolioStats from './comp/section3'
import UniqueCTA from './comp/CTA'

const page = () => {
  return (
    <div>
      <PortfolioPage/>
      <FeaturedProjects/>
      <PortfolioCategories/>
      <PortfolioProcess/>
      <PortfolioStats/>
      <PhotoTextSection/>
      <UniqueCTA/>
    </div>
  )
}

export default page
