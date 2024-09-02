"use client"
import AboutUs from './AboutUs'
import React from 'react'

interface AboutUsPageInterface {
  pos?: string;
  id: any;
}

const About : React.FC<AboutUsPageInterface>= () => {
  return (
    <div><AboutUs id={'about'}/></div>
  )
}

export default About