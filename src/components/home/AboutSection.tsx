import React from 'react';
import { motion } from 'framer-motion';
import { fadeInVariants, staggerVariants } from './types';
import usability from '../../assets/icons/usability_icon.svg';
import support from '../../assets/icons/support_icon.svg';
import activity from '../../assets/icons/activity_icon.svg';

const AboutSection: React.FC = React.memo(() => {
  return (
    <motion.div 
      className="zone" 
      id="aboutus"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInVariants}
    >
      <div className="about-content">
        <motion.h1 
          className="title"
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
          }}
        >
          <span className="primary">///</span> ABOUT US
        </motion.h1>
        
        <motion.p 
          className="description"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 0.5, y: 0, transition: { duration: 0.8, delay: 0.2 } }
          }}
        >
          zProject, led by <strong>zSquad</strong>, is a French project run by a team of
          passionate developers offering a wide range of development services.
          Our team specializes in creating <strong>websites</strong>, <strong>Discord bots</strong>, and <strong>FiveM
          elements</strong> (RageUI and React). Additionally, we provide high-quality
          graphic design services tailored to your specific needs. Whether it's
          logo design, UI/UX design, or any other graphic element, we guarantee
          top-tier visuals that enhance your project. For the development side,
          we are committed to providing our users with both free and open-source
          solutions, as well as paid options with encryption. Our primary focus
          is ensuring the <strong>security, optimization, and smooth operation</strong> of our
          scripts, combined with visually captivating designs that leave a
          lasting impression.
        </motion.p>
        
        <motion.div 
          id="titles"
          variants={staggerVariants}
        >
          <FeatureCard 
            title="USABILITY" 
            icon={usability} 
            delay={0}
            content="At zProject, we prioritize usability by designing intuitive and
              user-friendly solutions. Our scripts and tools are developed with
              a focus on accessibility, ensuring that even those with minimal
              technical knowledge can implement and manage them effortlessly.
              Whether it's our FiveM scripts, Discord bots, or web solutions, we
              strive to create seamless experiences with well-documented
              features and clear interfaces. Our goal is to simplify complex
              processes while maintaining high performance and flexibility."
          />
          
          <FeatureCard 
            title="SUPPORT" 
            icon={support} 
            delay={0.2}
            content="We believe that great development goes hand in hand with
              exceptional support. Our team is dedicated to assisting clients at
              every stage, from installation to troubleshooting and
              customization. We offer responsive support through multiple
              channels, including Discord, ensuring quick and efficient
              resolutions to any issues. Whether you're using our free solutions
              or premium services, we are committed to providing reliable
              assistance to keep your projects running smoothly."
          />
          
          <FeatureCard 
            title="ACTIVITY" 
            icon={activity} 
            delay={0.4}
            content="The zSquad stands out for its constant activity and innovation.
              Our team regularly releases updates, optimizations, and new
              features to enhance user experience. We actively listen to
              community feedback and implement improvements to stay ahead of
              industry trends. By maintaining a steady development pace and
              engaging with our users, we ensure that our solutions remain
              relevant, secure, and fully optimized for modern needs."
          />
        </motion.div>
      </div>
    </motion.div>
  );
});

interface FeatureCardProps {
  title: string;
  icon: string;
  content: string;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, icon, content, delay }) => (
  <motion.div 
    className="part"
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay } }
    }}
  >
    <div className="titleContainer">
      <h1 className="title">{title}</h1>
      <img src={icon} className="icon" alt={`${title} icon`} />
    </div>
    <p className="content">{content}</p>
  </motion.div>
);

AboutSection.displayName = 'AboutSection';

export default AboutSection;