import React from "react";
import {
  Creator_content,
  Creator_wrapper,
  Top,
  Mid,
  Down,
} from "./CreatorsStyle";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import Team1 from "../assets/Team1.png";
import Team2 from "../assets/Team2.png";
import Team3 from "../assets/Team3.png";
import Team4 from "../assets/Team4.png";

const teamMembers = [
  {
    img: Team1,
    name: "Daniel Whitken",
    role: "CEO",
    desc: "Daniel is the creative force behind powerful purpose-driven branding strategies that elevate businesses",
  },
  {
    img: Team2,
    name: "Sarah Lee",
    role: "Lead Designer",
    desc: "Sarah crafts visually stunning designs that communicate brand stories with clarity and impact.",
  },
  {
    img: Team3,
    name: "Michael Chen",
    role: "Head of Strategy",
    desc: "Michael develops innovative strategies that drive growth and ensure long-term success for clients.",
  },
  {
    img: Team4,
    name: "Priya Patel",
    role: "Marketing Director",
    desc: "Priya leads marketing campaigns that connect brands with audiences in meaningful ways.",
  },
];

const Creators = () => {
  return (
    <Creator_content>
      <Creator_wrapper>
        <Top>
          <div className="first">Our Team</div>
          <div className="second">
            <h1>Meet the Creators</h1>
          </div>
          <div className="third">
            Our team seamlessly blends strategy, design, expertise and passion
            to create powerful lasting impact.
          </div>
        </Top>
        <Mid>
          <div className="mid_wrapper">
            {teamMembers.map((member) => (
              <div className="card" >
                <div className="card_wrapper">
                  <img src={member.img} />
                  <div className="card_right">
                    <h4>{member.name}</h4>
                    <h5>{member.role}</h5>
                    <h6>{member.desc}</h6>
                    <div className="icons">
                      <RiInstagramFill />
                      <IoLogoLinkedin />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Mid>
        <Down>
          <div className="btn">
            View all <FaRegArrowAltCircleRight />
          </div>
        </Down>
      </Creator_wrapper>
    </Creator_content>
  );
};

export default Creators;
