import React from 'react'
import { Footer_content, Footer_wrapper, First, Second, Third } from './FooterStyle'
import Footer_img from '../assets/Footer_img.png'
import Logo from '../assets/Logo.png'
import { RiFacebookBoxFill } from "react-icons/ri";
import { IoLogoLinkedin } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <Footer_content>
        <Footer_wrapper>
            <First>
                <div className='firstleft'>
                    <div className='firstleft1'>Demo</div>
                    <div className='firstleft2'><h1>Request A Demo</h1></div>
                    <div className='firstleft3'>
                        <input type='email' placeholder='Enter your email' />
                        <div className='footer_btn'>Get Started</div>
                    </div>
                </div>
                <div className='firstright'><img src={Footer_img} className='animate__animated animate__fadeIn'/></div>
            </First>
            <Second>
                <div className='secondleft'>
                    <div className='secondleft1'>
                        <img src={Logo} className='logo'/>
                        Triloe
                    </div>
                    <div className='secondleft2'>
                        Unlock performance with data-driven campaigns, creative storytelling, and impactful branding
                    </div>
                    <div className='secondleft3'>
                        <div className='icons'><FaSquareXTwitter/></div>
                        <div className='icons'><RiFacebookBoxFill/></div>
                        <div className='icons'><RiInstagramFill/></div>
                        <div className='icons'><IoLogoLinkedin/></div>
                    </div>
                </div>
                <div className='secondright'>
                    <div className='options'>
                        <h3>Explore</h3>
                        <ul>
                            <li>What We Offer</li>
                            <li>Case Studies</li>
                            <li>Blog & Insights</li>
                            <li>Resources</li>
                            <li>FAQs</li>
                        </ul>
                    </div>
                    <div className='options'>
                        <h3>Company</h3>
                        <ul>
                            <li>Home</li>
                            <li>About</li>
                            <li>Services</li>
                            <li>Testimonials</li>
                            <li>Pricing</li>
                            <li>Career</li>
                        </ul>
                    </div>
                    <div className='options'>
                        <h3>Legal Links</h3>
                        <ul>
                            <li>Privacy Policy</li>
                            <li>Cookie Policy</li>
                            <li>Disclaimer</li>
                            <li>Copyright</li>
                        </ul>
                    </div>
                </div>
            </Second>
            <hr></hr>
            <Third>
                <div className='copyright'><p>&copy; Triloe Inc. All Rights Reserved</p></div>
            </Third>
        </Footer_wrapper>
    </Footer_content>
  )
}

export default Footer
