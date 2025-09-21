import React from 'react'
import { BlogHero } from './comp/blogHero'
import { FeaturedPost } from './comp/post'
import { BlogGrid } from './comp/blogGrid'
import { BlogCTA } from './comp/blogCTA'
import AboutAuthor from './comp/author'

const page = () => {
  return (
    <div>
      <BlogHero/>
      <FeaturedPost/>
      <BlogGrid/>
      <AboutAuthor/>
      <BlogCTA/>
    </div>
  )
}

export default page
