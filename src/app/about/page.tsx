import React from 'react';
import AboutUs from './AboutUs';

interface AboutInterface {
  id: string;
  pos: "right" | "left" | "center" | undefined;
}

const About: React.FC<AboutInterface> = ({ id, pos }) => {
  return (
    <div>
      <AboutUs id={id} pos={pos} />
    </div>
  );
}

export default About;
