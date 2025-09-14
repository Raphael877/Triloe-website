import styled from "styled-components";

export const Services_content = styled.div`
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: "Roboto", sans-serif;

    @media (max-width: 900px) {
        height: auto;
        padding: 2rem 0;
    }
`
export const Services_wrapper = styled.div`
    width: 90%;
    height: 85%;
    display: flex;

    @media (max-width: 900px) {
        flex-direction: column;
        height: auto;
        width: 100%;
        gap: 2rem;
        padding: 2rem;
    }
`
export const Left = styled.div`
    width: 50%;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;

    .one{
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 2.2rem;
        font-size: 0.9rem;
        border: 1px solid lightgray;
        width: 25%;
        height: 7%;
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
        gap: 0.5rem;
        color: white;
        background-color: #3353FD;
        border-radius: 2.2rem;
        width: 30%;
        height: 10%;
        font-size: 0.9rem;
        cursor: pointer;
        &:hover{
            background-color: #516dfb;
            scale: 1.04;
        }
    }

    @media (max-width: 900px) {
        width: 100%;
        
        .one, .four {
            width: 40%;
            padding: 10px;
        }
        .two {
            font-size: 1.5rem;
        }
    }
    @media (max-width: 600px) {
        .one, .four {
            width: 50%;
        }
        .two {
            font-size: 1.1rem;
        }
    }
`
export const Right = styled.div`
    width: 50%;
    height: 100%;

    .rightcontent{
        width: 100%;
        height: 25%;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        
        .top{
            width: 100%;
            display: flex;
            gap: 1rem;

            .up{
                display: flex;
                justify-content: center;
                align-items: center;
                width: 2rem;
                height: 2rem;
                border-radius: 50%;
                border: 1px solid lightgray;
                cursor: pointer;
            }
            .topright{
                display: flex;
                justify-content: center;
                align-items: center;
            }
        }
        .down{
            width: 100%;
        }
    }

    @media (max-width: 900px) {
        width: 100%;
        .rightcontent {
            height: auto;
            margin-bottom: 2rem;
        }
    }
    @media (max-width: 600px) {
        .rightcontent {
            gap: 0.5rem;
            
            .top {
                gap: 0.5rem;

                .up {
                    width: 1.5rem;
                    height: 1.5rem;
                }
                .topright h2 {
                    font-size: 1rem;
                }
            }
            .down {
                font-size: 0.9rem;
            }
        }
    }
`