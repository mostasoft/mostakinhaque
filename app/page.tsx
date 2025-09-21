import React from 'react'
import Hero from './homeComp/Hero';
import AboutSection from './homeComp/About';
import ProjectsSection from './homeComp/PublishedProject';
import SkillsSection from './homeComp/Skill';
import Project from './homeComp/projects';
import ClientReviews from './homeComp/review';
import Experience from './homeComp/Experience';
import BlogSection from './homeComp/blog';
import InteractiveProjectShowcase from './homeComp/Project';

export default function Page() {
  return (
    <div>
      <Hero/>
      <AboutSection/>
      <ProjectsSection/>
      <InteractiveProjectShowcase/>
      <BlogSection/>
      <SkillsSection/>
      <Project/>
      <Experience/>
      <ClientReviews/>
    </div>
  )
}

