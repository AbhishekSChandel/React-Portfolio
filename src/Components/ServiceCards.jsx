
import React, { useRef } from 'react';
import styled from 'styled-components';
import { FaGlobe, FaMobileAlt, FaRobot } from 'react-icons/fa';
import { FaSquareArrowUpRight } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";

// Data for the back of each card
const cardBackData = [
  {
    label: "Web Dev Projects",
    icon: <FaGlobe size={50} color="#fff" />,
  },
  {
    label: "App Dev Projects",
    icon: <FaMobileAlt size={50} color="#fff" />,
  },
  {
    label: "AI Projects",
    icon: <FaRobot size={50} color="#fff" />,
  },
];

// Data for the front of each card (customize these as you wish)
const cardFrontData = [
  {
    badge: "Web",
    title: "View All Projects Web DeV Projects",
    footer: " Total Projects | 4 ",
    link: "/projects#web",
  },
  {
    badge: "App",
    title: "View App DeV Projects | React-Native",
    footer: "Total Projects | 3",
    link: "/projects#app",
  },
  {
    badge: "Ai",
    title: "View AI projects used in real life",
    footer: "Total Projects | 2",
    link: "/projects#ai",
  },
];

const ServiceCards = () => {
  // We'll use an array of refs to control each card's animation
  const cardRefs = useRef([]);

  // Handler for click animation
  const handleCardClick = (idx) => {
    const card = cardRefs.current[idx];
    if (card) {
      card.classList.remove('clicked'); // reset if already clicked
      // Force reflow to restart animation
      void card.offsetWidth;
      card.classList.add('clicked');
    }
  };

  return (
    <StyledRow>
      {cardBackData.map((card, idx) => (
        <StyledWrapper key={idx}>
          <Link
            to={cardFrontData[idx].link}
            style={{ textDecoration: "none" }}
            onClick={() => handleCardClick(idx)}
          >
            <div
              className="card"
              style={{ cursor: "pointer" }}
              ref={el => cardRefs.current[idx] = el}
            >
              <div className="content">
                {/* BACK (with icon and label) */}
                <div className="back">
                  <div className="back-content" style={{ gap: 10 }}>
                    {card.icon}
                    <strong style={{ fontSize: 13.5 }}>{card.label}</strong>
                  </div>
                </div>
                {/* FRONT (customized per card) */}
                <div className="front">
                  <div className="img">
                    <div className="circle"></div>
                    <div className="circle" id="right"></div>
                    <div className="circle" id="bottom"></div>
                  </div>
                  <div className="front-content">
                    <small className="badge">{cardFrontData[idx].badge}</small>
                    <div className="description">
                      <div className="title">
                        <p className="title">
                          <strong>{cardFrontData[idx].title}</strong>
                        </p>
                        <FaSquareArrowUpRight size={15} color="#20c997" />
                      </div>
                      <p className="card-footer">
                        {cardFrontData[idx].footer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </StyledWrapper>
      ))}
    </StyledRow>
  );
};

const StyledRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4rem;
`;

const StyledWrapper = styled.div`
  .card {
    overflow: visible;
    width: 195px;
    height: 315px;
    transition: transform 0.15s cubic-bezier(.4,2,.6,1), box-shadow 0.15s;
    gap: 15rem;
  }

  /* Mobile screen optimizations */
  @media (max-width: 768px) {
    .card {
      width: 170px;
      height: 300px;
      
    }
  }

// for mobile screens
  @media (max-width: 480px) {
    .card {
      width: 130px;
      height: 230px;
    }
  }

  @media (max-width: 360px) {
    .card {
      width: 240px;
      height: 360px;
    }
  }

  .card.clicked {
    transform: scale(0.94);
    box-shadow: 0px 0px 20px 4px #20c99755;
    transition: transform 0.15s, box-shadow 0.15s;
  }

  .card.clicked:active {
    /* For extra feedback if user holds click */
    transform: scale(0.92);
  }

  .card:not(.clicked) {
    /* Reset transform if not clicked */
    transform: scale(1);
  }

  .content {
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 300ms;
    box-shadow: 0px 0px 10px 1px #000000ee;
    border-radius: 5px;
  }

  .front, .back {
    background-color: #151515;
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: 5px;
    overflow: hidden;
  }

  .back {
    width: 100%;
    height: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
    overflow: hidden;
  }

  .back::before {
    position: absolute;
    content: ' ';
    display: block;
    width: 160px;
    height: 160%;
    background: linear-gradient(90deg, transparent, #f0b000, #f0b000, #f0b000, #f0b000, #f0b000);
    animation: rotation_481 5000ms infinite linear;
  }

  .back-content {
    position: absolute;
    width: 99%;
    height: 99%;
    background-color: #151515;
    border-radius: 5px;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 30px;
  }

  .card:hover .content {
    transform: rotateY(180deg);
  }

  @keyframes rotation_481 {
    0% {
      transform: rotateZ(0deg);
    }

    0% {
      transform: rotateZ(360deg);
    }
  }

  .front {
    transform: rotateY(180deg);
    color: white;
  }

  .front .front-content {
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .front-content .badge {
    background-color: #00000055;
    padding: 2px 10px;
    border-radius: 10px;
    backdrop-filter: blur(2px);
    width: fit-content;
  }

  .description {
    box-shadow: 0px 0px 10px 5px #00000088;
    width: 100%;
    padding: 10px;
    background-color: #00000099;
    backdrop-filter: blur(5px);
    border-radius: 5px;
  }

  .title {
    font-size: 10px;
    max-width: 100%;
  display:flex;
    justify-content: space-between;
  }

  .title p {
    width: 50%;
  }

  .card-footer {
    color: #ffffff88;
    margin-top: 5px;
    font-size: 10px;
  }

  .front .img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .circle {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background-color: #ffbb66;
    position: relative;
    filter: blur(15px);
    animation: floating 2600ms infinite linear;
  }

  #bottom {
    background-color: #ff8866;
    left: 50px;
    top: 0px;
    width: 150px;
    height: 150px;
    animation-delay: -800ms;
  }

  #right {
    background-color: #ff2233;
    left: 160px;
    top: -80px;
    width: 30px;
    height: 30px;
    animation-delay: -1800ms;
  }

  @keyframes floating {
    0% {
      transform: translateY(0px);
    }

    50% {
      transform: translateY(10px);
    }

    100% {
      transform: translateY(0px);
    }
  }
`;

export default ServiceCards;
