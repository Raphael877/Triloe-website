import React from 'react'
import { Article_content, Article_wrapper, Top, Mid, Down } from './ArticleStryle'
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { IoArrowBackSharp } from "react-icons/io5";
import { MdArrowForward } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import Team1 from '../assets/Team1.png'
import Team2 from '../assets/Team2.png'
import Article_left from '../assets/Article_left.png'
import Article_right from '../assets/Article_right.png'

const Article = () => {
  return (
    <Article_content>
        <Article_wrapper>
          <Top>
            <div className='topleft'>
              <div className='topleft1'>Our Blogs</div>
              <div className='topleft2'><h1>Read Articles</h1></div>
              <div className='topleft3'>Explore quick tips and insights to boost your marketing game</div>
            </div>
            <div className='topright'>
              <div className='left_arrow'><IoArrowBackSharp/></div>
              <div className='right_arrow'><MdArrowForward /></div>
            </div>
          </Top>
          <Mid>
            <div className='midleft'>
              <div className='midleft_wrapper'>
                <div className='first'><img src={Article_left} /></div>
                <div className='second'>
                  <div className='secondleft'><img src={Team1} /><div> <span>Lille Parker</span><br></br>Ui/Ux Designer</div></div>
                  <div className='secondright'><FaRegClock/> 10 mins read</div>
                </div>
                <hr></hr>
                <h3>Create Impact With Bold Visual Storytelling.</h3>
                <p>Learn how to craft messages that drive action and deliver results</p>
              </div>
            </div>
            <div className='midright'>
              <div className='midright_wrapper'>
                <div className='first'><img src={Article_right} /></div>
                <div className='second'>
                  <div className='secondleft'><img src={Team2} /><div> <span>Elina Ross</span><br></br>Director</div></div>
                  <div className='secondright'><FaRegClock/> 2 mins read</div>
                </div>
                <hr></hr>
                <h3>Blend Emotiuon In Design.</h3>
                <p>Explore the power of human emotion</p>
              </div>
            </div>
          </Mid>
          <Down>
            <div className='read'>Read more <FaRegArrowAltCircleRight/></div>
          </Down>
        </Article_wrapper>
    </Article_content>
  )
}

export default Article
