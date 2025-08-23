import React from 'react'
import './About.css'
import profile_img from '../../assets/about_profile.svg'
import theme_pattern from '../../assets/theme_pattern.svg'

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="Profile" />
        </div>

        <div className="about-right">
          <div className="about-para">
            <p>
              Hi, I'm <strong>Abhishek Jadhav</strong>, a passionate Front-End Developer with a solid foundation in both web development and programming. I specialize in <strong>HTML5</strong>, <strong>CSS3</strong>, <strong>JavaScript</strong>, and <strong>React</strong>, along with modern styling tools like <strong>Tailwind CSS</strong> and <strong>SCSS</strong>.
            </p>
            <p>
              I hold a <strong>B.Sc. in Computer Science</strong> and have additional experience working with backend technologies like <strong>Java</strong> and <strong>SQL</strong>. I'm always eager to learn new technologies, solve real-world problems, and build clean, responsive web applications.
            </p>
          </div>

          <div className="about-skills">
            <div className="about-skill"><p>HTML5</p><hr style={{width:"90%"}}/></div>
            <div className="about-skill"><p>CSS3</p><hr style={{width:"70%"}}/></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{width:"75%"}}/></div>
            <div className="about-skill"><p>React.js</p><hr style={{width:"80%"}}/></div>
            <div className="about-skill"><p>Tailwind CSS</p><hr style={{width:"70%"}}/></div>
            <div className="about-skill"><p>SCSS</p><hr style={{width:"80%"}}/></div>
            <div className="about-skill"><p>Java</p><hr style={{width:"74%"}}/></div>
            <div className="about-skill"><p>SQL</p><hr style={{width:"60%"}}/></div>
          </div>
        </div>
      </div>

      <div className="about-achivements">
        <div className="about-achivement">
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h1>1+</h1>
          <p>YEARS EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h1>8+</h1>
          <p>TECHNOLOGIES USED</p>
        </div>
      </div>
    </div>
  )
}

export default About
