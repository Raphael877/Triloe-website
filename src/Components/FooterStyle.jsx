import styled from "styled-components";

export const Footer_content = styled.div`
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: "Roboto", sans-serif;
    color: #4e4d4d;

    @media (max-width: 900px) {
        height: auto;
        padding: 2rem 0;
    }
`

export const Footer_wrapper = styled.div`
    width: 80%;
    height: 90%;
    display: flex;
    flex-direction: column;
    gap: 1.8rem;

    @media (max-width: 900px) {
        width: 95%;
        height: auto;
        gap: 1.2rem;
    }
`

export const First = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
    height: 50%;
    gap: 5rem;

    .firstleft{
        display: flex;
        justify-content: center;
        flex-direction: column;
        gap: 0.8rem;
        width: 40%;
        height: 100%;

        .firstleft1{
            display: flex;
            justify-content: center;
            align-items: center;
            border: 1px solid lightgray;
            width: 15%;
            height: 10%;
            border-radius: 1.2rem;
        }
        .firstleft2{
            font-size: 1.5rem;
            color: #0a0a45;
        }
        .firstleft3{
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid lightgray;
            border-radius: 1.2rem;
            width: 100%;
            height: 15%;
            overflow: hidden;
            padding-right: 0.1rem;

            input{
                width: 65%;
                height: 100%;
                border: none;
                outline: none;
                font-size: 0.9rem;
                padding-left: 1rem;
            }
            .footer_btn{
                display: flex;
                justify-content: center;
                align-items: center;
                width: 45%;
                height: 90%;
                border-radius:1.2rem ;
                background-color: #3353FD;
                color: white;
                cursor: pointer;
                &:hover{
                    background-color: #142b9e;
                    transition: 1s ease-in-out;
                }
            }
        }
    }
    .firstright{
        display: flex;
        justify-content: center;
        align-items: center;
        width: 50%;
        height: 100%;
        border-radius: 2rem;
        overflow: hidden;

        img{
            width: 100%;
            height: 100%;
        }
    }

    @media (max-width: 900px) {
        flex-direction: column;
        gap: 2rem;
        height: auto;

        .firstleft, .firstright {
            width: 100%;
            height: auto;
        }
        .firstright {
            margin-top: 1rem;
            img {
                height: 200px;
                object-fit: cover;
            }
        }
        .firstleft .firstleft1 {
            width: 30%;
            height: 2.5rem;
            font-size: 1rem;
        }
        .firstleft .firstleft3 {
            flex-direction: column;
            align-items: stretch;
            height: auto;
            gap: 0.5rem;
            input {
                width: 100%;
                height: 2.2rem;
                margin-bottom: 0.5rem;
            }
            .footer_btn {
                width: 100%;
                height: 2.2rem;
            }
        }
    }

    @media (max-width: 600px) {
        gap: 1rem;
        .firstleft .firstleft1 {
            width: 50%;
            font-size: 0.9rem;
        }
        .firstright img {
            height: 120px;
        }
    }
`

export const Second = styled.div`
    width: 100%;
    height: 35%;
    display: flex;
    gap: 4rem;

    .secondleft{
        width: 40%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .secondleft1{
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: bold;
            color: black;

            .logo{
                border-radius: 0.3rem;
                width: 1.5rem;
            }
        }
        .secondleft2{
            width: 100%;
        }
        .secondleft3{
            display: flex;
            align-items: center;
            gap: 1rem;

            .icons{
                display: flex;
                justify-content: center;
                align-items: center;
                border-radius: 50%;
                width: 2.5rem;
                height: 2.5rem;
                border: 1px solid lightgray;
                color: black;
                cursor: pointer;

                &:hover{
                    scale: 1.08;
                }    
            }
        }
    }

    .secondright{
        width: 60%;
        height: 100%;
        display: flex;
        justify-content: flex-end;
        gap: 2rem;

        .options{
            width: 20%;
            height: 100%;
            display: flex;
            flex-direction: column;
            gap: 1rem;

            h3{
                color: black;
            }
            ul{
                list-style-type: none;
                display: flex;
                flex-direction: column;
                gap: 0.2rem;

                li{
                    cursor: pointer;
                    &:hover{
                        text-decoration: underline;
                        color: blue;
                    }
                }
            }
        }
    }

    @media (max-width: 900px) {
        flex-direction: column;
        gap: 2rem;
        height: auto;

        .secondleft, .secondright {
            width: 100%;
            height: auto;
        }
        .secondright {
            justify-content: flex-start;
            gap: 1.5rem;
            .options {
                width: 40%;
            }
        }
    }

    @media (max-width: 600px) {
        gap: 1rem;
        .secondright {
            flex-direction: column;
            gap: 1rem;
            .options {
                width: 100%;
            }
        }
        .secondleft3 .icons {
            width: 2rem;
            height: 2rem;
        }
    }
`

export const Third = styled.div`
    text-align: center;
    font-size: 1rem;

    @media (max-width: 600px) {
        font-size: 0.9rem;
    }
`