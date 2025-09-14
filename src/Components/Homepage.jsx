import React from 'react'
import { Homepage_content, Header, Header_wrapper, Hero, Hero_wrapper } from './HomepageStyle'
import Logo from '../assets/Logo.png'
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { CgMenuRound } from "react-icons/cg";
import { GoDotFill } from "react-icons/go";
import Pass1 from '../assets/Pass1.jpg'
import Pass2 from '../assets/Pass2.jpg'
import Pass3 from '../assets/Pass3.jpg'
import Pass4 from '../assets/Pass4.jpg'

const Homepage = () => {
  return (
    <Homepage_content>
        <Header>
            <Header_wrapper>
                <div className='left'>
                    <img src={Logo} className='logo'/>
                    <p>Triloe</p>
                </div>
                <div className='mid'>
                        <ul>
                            <li className='home'>Home <GoDotFill/></li>
                            <li>About</li>
                            <li>Service</li>
                            <li>Testimonial</li>
                            <li>Pricing</li>
                            <li>Careers</li>
                        </ul>
                </div>
                <div className='right'>
                    <div className='contact'>Contact us <FaRegArrowAltCircleRight/></div>
                </div>
                <CgMenuRound className='menu'/>
            </Header_wrapper>
        </Header>
        <Hero>
            <Hero_wrapper>
                <div className='left_hero'>
                    <div className='left_hero_wrapper'>
                        <div className='one'>Smart Marketing</div>
                        <div className='two'><h1>
                            Fuel Your<br></br> Growth With<br></br> Bold Marketing</h1>
                        </div>
                        <div className='three'>Unlock performance with data-driven campaigns, creative<br></br> storytelling, and impactful branding</div>
                        <div className='four'>Get Started Free <FaRegArrowAltCircleRight/>  </div>
                    </div>
                </div>
                <div className='right_hero'>
                    
                        <img src={Pass1} className='pass1'/>
                        <img src={Pass2} className='pass2'/>
                        <img src={Pass3} className='pass3'/>
                        <img src={Pass4} className='pass4'/>
                    
                    <div className='trust'><h1>520+</h1><p>Trusted<br></br> customer</p></div>
                    <div className='blueback'></div>
                </div>
                
            </Hero_wrapper>
        </Hero>
    </Homepage_content>
  )
}

export default Homepage
