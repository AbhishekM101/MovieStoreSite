import React, { forwardRef } from 'react';

const AboutSection = forwardRef<HTMLElement>((props, ref) => {
  return (
    <>
      <h2>About Me</h2>
      <img 
        src="/me.jpg" 
        alt="Abhi" 
        className="photo"
      />
      <div className="description">
        <p>I am a sophomore at Georgia Tech from San Jose, California, majoring in Computer Science with threads in Intelligence and Information. In my free time, I enjoy playing basketball, working out, board games, hiking, and backpacking. I am passionate about computer science and the ways it can be applied to solve meaningful problems. Looking ahead, I hope to build a startup in the education or healthcare space where I can combine my skills and interests to make a real impact.</p>
      </div>
    </>
  );
});

AboutSection.displayName = 'AboutSection';

export default AboutSection;
