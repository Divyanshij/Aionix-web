import {easeOut, motion} from 'framer-motion'
import "./AboutSection.css";
const AboutSection = () =>{ return(
  <motion.section
  className='about-section'
  id='about'
  initial={{ opacity: 0, y: 50 }}
  whileInView={{opacity:1 , y: 0}}
  transition={{duration:0.8, ease:easeOut}}
  viewport={{once:true , amount: 0.3}}
  >
<div className="about-box">
        <h2>What we do</h2>
        <p>
          AIONX is a next-gen technology holding group investing in and
          accelerating disruptive innovation—from AI to mobility, from fintech
          to future internet.
        </p>
      </div>
  </motion.section>
  )
}
export default AboutSection;