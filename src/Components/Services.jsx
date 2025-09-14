import React from 'react'
import {Services_content, Services_wrapper, Left, Right} from './ServicesStyle'
import { FaRegArrowAltCircleRight } from 'react-icons/fa'
import { LiaUserFriendsSolid } from "react-icons/lia";
import { TiInfinityOutline } from "react-icons/ti";
import { MdOutlineContentPasteSearch } from "react-icons/md";
import { MdOutlineCampaign } from "react-icons/md";

const services = [
  {
    icon: <LiaUserFriendsSolid />,
    title: "Brand Consulting",
    subtitle: "We shape your brand's voice and vision using insights, creativity, and market understanding."
  },
  {
    icon: <TiInfinityOutline />,
    title: "Performance Marketing",
    subtitle: "ROI-focused campaigns designed to maximize conversions and drive measurable business growth."
  },
  {
    icon: <MdOutlineContentPasteSearch />,
    title: "Content Marketing",
    subtitle: "Content that not only engages but also builds brand loyalty and fosters long term relationship with your audience."
  },
  {
    icon: <MdOutlineCampaign />,
    title: "Campaign Development",
    subtitle: "Our integrated campaigns are strategically designed to drive meaningful engagement and achieve tangible outcomes."
  }
];

const Services = () => {
  return (
    <Services_content>
        <Services_wrapper>
            <Left>
               <div className='one'>Our Services</div>
                        <div className='two'><h1>
                            Our Marketing<br />Solutions</h1>
                        </div>
                        <div className='three'>We deliver tailored marketing solutions designed to<br /> scale your brand and drive measuring results</div>
                        <div className='four'>Read More <FaRegArrowAltCircleRight/>  </div> 
            </Left>
            <Right>
                {services.map((service) => (
                  <div className='rightcontent'>
                    <div className='top'>
                        <div className='up'>{service.icon}</div>
                        <div className='topright'><h2>{service.title}</h2></div>
                    </div>
                    <div className='down'>{service.subtitle}</div>
                  </div>
                ))}
            </Right>
        </Services_wrapper>
    </Services_content>
  )
}

export default Services