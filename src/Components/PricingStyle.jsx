import styled from "styled-components";

export const Pricing_content = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "Roboto", sans-serif;
  background-color: aliceblue;
`;

export const Pricing_wrapper = styled.div`
  width: 80%;
  height: 90%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Top = styled.div`
  display: flex;
  width: 100%;
  height: 25%;
  gap: 6rem;

  .topleft {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 50%;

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
      font-size: 1.4rem;
    }
  }
  .topright {
    width: 30%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    text-align: center;
  }
`;

export const Mid = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 10%;

  .date {
    display: flex;
    width: 20%;
    height: 70%;
    background-color: white;
    border-radius: 1.2rem;
    justify-content: center;
    align-items: center;

    .month {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50%;
      height: 90%;
      background-color: #3353fd;
      border-radius: 1.2rem;
      color: white;
      cursor: pointer;
      &:hover {
        background-color: #7d91f8;
      }
    }
    .year {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50%;
      height: 90%;
      border-radius: 1.2rem;
      cursor: pointer;
      &:hover {
        background-color: lightgray;
      }
    }
  }
`;

export const Down = styled.div`
  width: 100%;
  height: 60%;
  display: flex;
  justify-content: center;
  align-items: center;

  .pricing_cards {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: stretch;
    gap: 2rem;
  }

  .pricing_card {
    background: #fff;
    border-radius: 1.2rem;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    padding: 2rem 1.5rem;
    width: 28%;
    min-width: 220px;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: box-shadow 0.2s, transform 0.2s;
    border: 2px solid transparent;
  }

  .card_btn {
    margin-top: 1.2rem;
    padding: 0.7rem 2.2rem;
    background: #3353fd;
    color: #fff;
    border: none;
    border-radius: 1.2rem;
    font-size: 1rem;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
    box-shadow: 0 2px 8px rgba(51, 83, 253, 0.08);
  }
  .card_btn:hover {
    background: #2233a8;
    transform: scale(1.05);
  }

  .pricing_card.highlight {
    border-color: #3353fd;
    box-shadow: 0 8px 24px rgba(51, 83, 253, 0.12);
    transform: scale(1.04);
  }

  .card_title {
    font-size: 1.2rem;
    font-weight: bold;
    color: #0a0a45;
    margin-bottom: 0.5rem;
  }
  .card_price {
    font-size: 2rem;
    color: #3353fd;
    margin-bottom: 1rem;
  }
  .card_features {
    list-style: none;
    padding: 0;
    margin: 0;
    width: 100%;
  }
  .card_features li {
    font-size: 1rem;
    color: #3f3d3d;
    margin-bottom: 0.5rem;
    text-align: center;
  }

  @media (max-width: 900px) {
    height: auto;
    .pricing_cards {
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
    }
    .card_btn {
      width: 100%;
      font-size: 1rem;
      padding: 0.7rem 0;
    }
    .pricing_card {
      width: 60%;
      min-width: 180px;
      padding: 1.5rem 1rem;
    }
    .card_btn {
      font-size: 0.95rem;
      padding: 0.6rem 0;
    }
  }

  @media (max-width: 600px) {
    .pricing_cards {
      gap: 1rem;
    }
    .pricing_card {
      width: 98%;
      min-width: 120px;
      padding: 1rem 0.5rem;
    }
    .card_title {
      font-size: 1rem;
    }
    .card_price {
      font-size: 1.3rem;
    }
    .card_features li {
      font-size: 0.95rem;
    }
  }
`;
