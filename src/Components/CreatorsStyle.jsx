import styled from "styled-components";

export const Creator_content = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "Roboto", sans-serif;

  @media (max-width: 900px) {
    height: auto;
    padding: 3rem 0;
  }

  @media (max-width: 600px) {
    padding: 1.5rem 0;
    min-height: 100vh;
    align-items: flex-start;
  }
`;

export const Creator_wrapper = styled.div`
  width: 80%;
  height: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 900px) {
    width: 98%;
    height: auto;
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 0 0.5rem;
  }
`;

export const Top = styled.div`
  width: 50%;
  height: 25%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;

  .first {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 1.2rem;
    font-size: 0.8rem;
    border: 1px solid lightgray;
    height: 25%;
    width: 20%;
    color: #3f3d3d;
  }
  .second {
    width: 100%;

    h1 {
      font-size: 3rem;
      color: #0a0a45;
      font-family: muli, sans-serif;
    }
  }
  .third {
    width: 80%;
  }

  @media (max-width: 900px) {
    width: 90%;
    .second h1 {
      font-size: 2.2rem;
    }
    .first {
      width: 35%;
      height: 32px;
    }
  }

  @media (max-width: 600px) {
    width: 100%;
    .second h1 {
      font-size: 1.3rem;
    }
    .first {
      width: 60%;
      height: 28px;
      font-size: 0.95rem;
    }
    .third {
      width: 100%;
      font-size: 0.95rem;
    }
  }
`;

export const Mid = styled.div`
  height: 65%;
  width: 80%;
  margin-top: 1rem;

  .mid_wrapper {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    height: 100%;
    gap: 2rem;
    justify-content: center;

    .card {
      width: 45%;
      height: 45%;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 1.2rem;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
      background: #fff;
      &:hover{
        cursor: pointer;
        scale: 1.1;
        transition: 1s ease-in-out;
      }

      .card_wrapper {
        display: flex;
        width: 95%;
        height: 90%;
        gap: 1rem;

        img {
          width: 50%;
          height: 100%;
          border-radius: 1.2rem;
          object-fit: cover;
        }
        .card_right {
          width: 50%;
          height: 50%;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;

          h5 {
            color: orange;
          }
          .icons {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
          }
        }
      }
    }
  }

  @media (max-width: 900px) {
    width: 98%;
    .mid_wrapper {
      gap: 1rem;
    }
    .card {
      width: 100%;
      height: 180px;
    }
  }

  @media (max-width: 600px) {
    width: 100%;
    .mid_wrapper {
      flex-direction: column;
      gap: 0.7rem;
    }
    .card {
      width: 100%;
      height: 140px;
      border-radius: 0.8rem;
    }
    .card_wrapper {
      gap: 0.5rem;
    }
    .card_right {
      gap: 0.3rem;
      h4 {
        font-size: 1rem;
      }
      h5 {
        font-size: 0.9rem;
      }
      h6 {
        font-size: 0.8rem;
      }
    }
  }
`;

export const Down = styled.div`
  width: 100%;
  height: 10%;
  display: flex;
  justify-content: center;
  align-items: flex-end;

  .btn {
    background-color: #3353fd;
    width: 10%;
    height: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    border-radius: 1.2rem;
    color: white;
    font-size: 0.8rem;
    cursor: pointer;
    &:hover{
        background-color: #5a6bbe;
    }
  }

  @media (max-width: 900px) {
    .btn {
      width: 30%;
      font-size: 1rem;
    }
  }

  @media (max-width: 600px) {
    .btn {
      width: 60%;
      font-size: 1.05rem;
      height: 38px;
    }
  }
`;
