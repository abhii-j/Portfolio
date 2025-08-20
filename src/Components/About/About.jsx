import React from 'react'
import './About.css'
import profile_img from '../../assets/about_profile.svg'
import theme_pattern from '../../assets/theme_pattern.svg'

const About = () => {
  return (
    <div className='about'>
      <div className="about-title">
          <h1>About Me</h1>
          <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
          <div className="about-left">
                 <img src={profile_img} alt="" />
          </div>

          <div className="about-right">
               <div className="about-para">
                    <p>Lorem ipsum dolor sit amet Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam, adipisci illo aspernatur eius itaque perspiciatis hic. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Inventore beatae recusandae ut est, quo, explicabo quidem ea placeat dolorum, consequuntur facilis fugit dolorem illum. Officia, iure eligendi. Sunt, laborum architecto.  consectetur adipisicing elit. Adipisci, porro.</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, atque deserunt! Quisquam aperiam voluptate possimus.</p>
               </div>
               <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
               </div>
          </div>
      </div>

      <div className="about-achivements">
          <div className="about-achivement">
               <h1>10+</h1>
               <p>PROJECTS CMPLETED</p>
          </div>
          <hr />
          <div className="about-achivement">
               <h1>10+</h1>
               <p>PROJECTS CMPLETED</p>
          </div>
          <hr />
          <div className="about-achivement">
               <h1>10+</h1>
               <p>PROJECTS CMPLETED</p>
          </div>
     

      </div>
    </div>
  )
}

export default About
