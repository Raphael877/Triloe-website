import styled from 'styled-components';
import Market_img from '../assets/Market_img.png';

export const Creative_content = styled.div`
  font-family: "Roboto", sans-serif;
  width: 100%;
  height: 100vh;
  background-color: #e2ebf3;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 900px) {
    height: auto;
    padding: 4rem 0;
  }

  @media (max-width: 600px) {
    padding: 2rem 0;
  }
`;

export const Creative_wrapper = styled.div`
  width: 90%;
  height: 80%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  overflow: hidden;

  @media (max-width: 900px) {
    flex-direction: column;
    height: auto;
  }
`;

export const Left = styled.div`
  width: 35%;
  height: 100%;
  background-image: url(${Market_img});
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 4rem;
  position: relative;

  img {
    position: absolute;
    top: 45%;
    right: -26%;
    border-radius: 1.5rem;
    width: 50%;
    height: 40%;
  }

  @media (max-width: 900px) {
    width: 70%;
    height: 400px;
    margin-bottom: 2rem;

    img {
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 60%;
      height: 40%;
    }
  }

  @media (max-width: 600px) {
    width: 90%;
    height: 300px;

    img {
      width: 70%;
      height: 50%;
    }
  }
`;

export const Right = styled.div`
  width: 45%;
  height: 80%;
  display: flex;
  flex-direction: column;
  color: #3f3d3d;
  gap: 1.2rem;

  .one {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 1.2rem;
    font-size: 0.8rem;
    border: 1px solid lightgray;
    height: 10%;
    width: 25%;
  }

  .two {
    font-family: muli, sans-serif;
    font-size: 2rem;
    color: #0a0a45;
  }

  .four {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    background-color: #3353FD;
    color: white;
    border-radius: 1.2rem;
    width: 25%;
    height: 12%;
    font-size: 0.85rem;
    cursor: pointer;

    &:hover {
      background-color: #516dfb;
      scale: 1.04;
    }
  }

  @media (max-width: 900px) {
    width: 70%;
    height: auto;
  }

  @media (max-width: 600px) {
    width: 90%;

    .one {
      width: 40%;
      height: 40px;
    }

    .four {
      width: 40%;
      height: 40px;
    }
  }
`