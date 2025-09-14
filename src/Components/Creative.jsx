import React from 'react'
import {Creative_content, Creative_wrapper, Left, Right} from './CreativeStyle'
import Sales from '../assets/Sales.png'
import { FaRegArrowAltCircleRight } from "react-icons/fa";

const Creative = () => {
  return (
    <Creative_content>
        <Creative_wrapper>
            <Left>
                <img src={ Sales } className='sales' />
            </Left>
            <Right>
                <div className='one'>Creative growth</div>
                <div className='two'><h1>Marketing That <br></br>Moves Brands<br></br> Forward</h1></div>
                <div className='three'>Unlock performance with data-driven campaigns, creative <br></br>storytelling, and impactful branding</div>
                <div className='four'>Read More <FaRegArrowAltCircleRight/></div>
            </Right>
        </Creative_wrapper>

    </Creative_content>
  )
}

export default Creative
