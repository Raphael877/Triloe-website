import styled from "styled-components"
import Hero_right_img from '../assets/Hero_right_img.jpg';

export const Homepage_content = styled.div`
    font-family: "Roboto", sans-serif;
    width: 100%;
    height: 100vh;

    @media (max-width: 900px) {
        height: auto;
    }
`

export const Header = styled.div`
    width: 100%;
    height: 15%;
    display: flex;
    justify-content: center;
    border-bottom: 1px solid lightgray;

    @media (max-width: 900px) {
        height: 70px;
    }
`

export const Header_wrapper = styled.div`
    width: 90%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .left{
        width: 20%;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 1.2rem;
        font-weight: bold;

        .logo{
            border-radius: 0.3rem;
            width: 1.5rem;
        }
    }
    .mid{
        display: flex;
        justify-content: center;
        align-items: center;
        width: 60%;
        height: 100%;

        ul{
            list-style-type: none;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.7rem;
            width: 100%;
            height: 100%;

            li{
                display: flex;
                justify-content: center;
                align-items: center;
                height: 50%;
                width: 20%;
                border-radius: 2.2rem;
                cursor: pointer;
                &:hover{
                    background-color: #f9f7f7;
                }
            }
            .home{
                background-color: #3353FD;
                color: white;
                gap: 0.3rem;
                &:hover{
                background-color: white;
                color: #3353FD;
                border: 1px solid #3353FD;
                }
            }
        }
    }
    .right{
        width: 20%;
        height: 100%;
        display: flex;
        justify-content: flex-end;
        align-items: center;

        .contact{
            background-color: #3353FD;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 70%;
            height: 50%;
            border-radius: 2.2rem;
            justify-self: flex-end;
            color: white;
            gap: 0.3rem;
            cursor: pointer;
            &:hover{
                background-color: white;
                color: #3353FD;
                border: 1px solid #3353FD;
            }
        }
    }
    .menu{
        display: none;
        font-size: 1.5rem;
        cursor: pointer;
    }

    @media (max-width: 900px) {
        .left {
            font-size: 1rem;
        }
        .mid {
            display: none;
        }
        .right {
            width: 30%;

            .contact {
                width: 100%;
                font-size: 0.9rem;
            }
        }
        .menu {
            display: block;
        }
    }
`

export const Hero = styled.div`
    width: 100%;
    height: 85%;
    display: flex;
    justify-content: center;
    align-items: center;

    @media (max-width: 900px) {
        height: auto;
    }
`

export const Hero_wrapper = styled.div`
    width: 90%;
    height: 80%;
    display: flex;

    .left_hero{
        width: 50%;
        height: 100%;
        display: flex;
        align-items: center;

        .left_hero_wrapper{
            width: 90%;
            height: 90%;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;

            .one{
                display: flex;
                justify-content: center;
                align-items: center;
                border-radius: 2.2rem;
                font-size: 0.9rem;
                border: 1px solid lightgray;
                width: 25%;
                height: 10%;
            }
            .two{
                font-family: muli, sans-serif;
                font-size: 2rem;
                color: #0a0a45;
            }
            .three{
                letter-spacing: 0.03rem;
            }
            .four{
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.3rem;
                color: white;
                background-color: #3353FD;
                border-radius: 2.2rem;
                width: 30%;
                height: 12%;
                font-size: 0.9rem;
                cursor: pointer;
                &:hover{
                    background-color: #516dfb;
                    scale: 1.04;
                }
            }
        }
    }
    .right_hero{
        width: 50%;
        height: 100%;
        background-image: url(${Hero_right_img});
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
        border-radius: 2.3rem;
        overflow: hidden;
        position: relative;

        .pass1, .pass2, .pass3, .pass4 {
            width: 3rem;
            height: 3rem;
            border: 1px solid #3353FD;
            border-radius: 50%;
            z-index: 2;
            position: absolute;
            top: 4%;
        }
        .pass1 { left:24%; }
        .pass2 { left:17%; }
        .pass3 { left:10%; }
        .pass4 { left:3%; }

        .blueback{
            width: 60%;
            height: 50%;
            background-color: #3353FD;
            position: absolute;
            top: -1rem;
            left: 0;
            z-index: 1;
            border-right: 1.3rem solid white;
            border-bottom: 1.3rem solid white;
            border-radius: 0 3rem 5rem 7rem;
            transform: skewX(-15deg); 
            transform-origin: top right;
        }

        .trust{
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2;
            position: absolute;
            gap: 1rem;
            top: 25%;
            left: 3%;
            font-size: 1.5rem;

            p{
                font-size: 0.7rem;
            }
        }
    }

    @media (max-width: 900px) {
        flex-direction: column;
        height: auto;

        .left_hero{
            width: 100%;
            margin-top: 2rem;
            justify-content: center;

            .left_hero_wrapper{
            .one, .four{
                width: 50%;
                padding: 10px;
            }
            .two{
                font-size: 1.5rem;
            }
        }
        }
        
        .right_hero {
            width: 100%;
            height: 300px;
            margin-top: 2rem;
            min-height: 250px;

            .pass1, .pass2, .pass3, .pass4{
                width: 2rem;
                height: 2rem;
            }
            .trust{
                font-size: 1rem;
                left: 9%;
            }
        }
    }
    @media (max-width: 600px) {
        .left_hero_wrapper .two {
            font-size: 1.2rem;
        }
        .left_hero_wrapper .one, 
        .left_hero_wrapper .four {
            width: 70%;
            font-size: 0.8rem;
        }
        .right_hero {
            min-height: 180px;
        }
    }
`