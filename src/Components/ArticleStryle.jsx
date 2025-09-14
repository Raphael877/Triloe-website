import styled from "styled-components";

export const Article_content = styled.div`
  font-family: "Roboto", sans-serif;
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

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

export const Article_wrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 85%;
  height: 90%;
  gap: 1rem;

  @media (max-width: 900px) {
    width: 98%;
    height: auto;
  }

  @media (max-width: 600px) {
    width: 100%;
    gap: 0.5rem;
    padding: 0 0.5rem;
  }
`;

export const Top = styled.div`
  width: 100%;
  height: 25%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .topleft {
    width: 30%;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    .topleft1 {
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 1.2rem;
      font-size: 0.8rem;
      border: 1px solid lightgray;
      height: 20%;
      width: 23%;
      color: #3f3d3d;
    }
    .topleft2 {
      color: #0a0a45;
      font-family: muli, sans-serif;
      font-size: 1.5rem;
    }
    .topleft3 {
      color: #3f3d3d;
    }
  }
  .topright {
    width: 13%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.2rem;

    .left_arrow {
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1rem;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      border: 1px solid lightgray;
      cursor: pointer;
      &:hover {
        background-color: #3353fd;
        scale: 1.08;
        color: white;
      }
    }
    .right_arrow {
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1rem;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      background-color: #3353fd;
      color: white;
      cursor: pointer;
      &:hover {
        scale: 1.08;
      }
    }
  }

  @media (max-width: 900px) {
    flex-direction: column;
    height: auto;
    gap: 1.5rem;
    .topleft {
      width: 100%;
      .topleft1 {
        width: 35%;
        height: 32px;
      }
      .topleft2 {
        font-size: 1.2rem;
      }
    }
    .topright {
      width: 100%;
      gap: 1rem;
      justify-content: flex-end;
    }
  }

  @media (max-width: 600px) {
    gap: 1rem;
    .topleft {
      .topleft1 {
        width: 60%;
        height: 28px;
        font-size: 0.95rem;
      }
      .topleft2 {
        font-size: 1rem;
      }
    }
    .topright {
      gap: 0.5rem;
      .left_arrow,
      .right_arrow {
        width: 2.2rem;
        height: 2.2rem;
        font-size: 0.9rem;
      }
    }
  }
`;

export const Mid = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  height: 60%;
  gap: 2rem;

  .midleft {
    height: 100%;
    width: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: white;
    border-radius: 1.5rem;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;

    .midleft_wrapper {
      display: flex;
      flex-direction: column;
      width: 95%;
      height: 90%;
      gap: 1rem;

      .first {
        width: 100%;
        height: 60%;
        border-radius: 1.5rem;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
        }
      }
      .second {
        width: 100%;
        height: 15%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.8rem;

        .secondleft {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          align-items: center;

          span {
            font-weight: bold;
          }

          img {
            width: 1.5rem;
            height: 1.5rem;
            border-radius: 50%;
          }
        }
        .secondright {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
        }
      }
      h3 {
        font-size: 0.8rem;
      }
      p {
        font-size: 0.8rem;
      }
    }
  }
  .midright {
    height: 100%;
    width: 30%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: white;
    border-radius: 1.5rem;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;

    .midright_wrapper {
      display: flex;
      flex-direction: column;
      width: 90%;
      height: 90%;
      gap: 1rem;

      .first {
        width: 100%;
        height: 60%;
        border-radius: 1.5rem;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
        }
      }
      .second {
        width: 100%;
        height: 15%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.8rem;

        .secondleft {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          align-items: center;

          span {
            font-weight: bold;
          }

          img {
            width: 1.5rem;
            height: 1.5rem;
            border-radius: 50%;
          }
        }
        .secondright {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
        }
      }
      h3 {
        font-size: 0.8rem;
      }
      p {
        font-size: 0.8rem;
      }
    }
  }

  @media (max-width: 900px) {
    flex-direction: column;
    height: auto;
    gap: 1.5rem;
    .midleft,
    .midright {
      width: 100%;
      height: 320px;
    }
  }

  @media (max-width: 600px) {
    gap: 1rem;
    .midleft,
    .midright {
      width: 100%;
      height: 220px;
      border-radius: 1rem;
    }
    .midleft_wrapper,
    .midright_wrapper {
      gap: 0.5rem;
    }
  }
`;

export const Down = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 7%;

  .read {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    background-color: #3353fd;
    width: 15%;
    height: 100%;
    border-radius: 1.2rem;
    font-size: 0.9rem;
    color: white;
    cursor: pointer;
    &:hover {
      background-color: #657df3;
    }
  }

  @media (max-width: 900px) {
    .read {
      width: 30%;
      font-size: 1rem;
    }
  }

  @media (max-width: 600px) {
    .read {
      width: 60%;
      font-size: 1.05rem;
      height: 38px;
    }
  }
`;
