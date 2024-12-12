"use client"
import AboutUs from './AboutUs'
import React from 'react'

interface AboutUsPageInterface {
  pos?: string;
  id: any;
}

const About : React.FC<AboutUsPageInterface>= () => {
  return (
    <AboutUs id={'about'}/>
  )
}

export default About