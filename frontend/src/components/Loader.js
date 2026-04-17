import React from 'react';
import styled from 'styled-components';

const Loader = () => {
  return (
    <StyledWrapper>
      <div className="container">
        <div className="action-rays" />
        <div className="pop-burst">
          <div className="word">AI</div>
        </div>
        <div className="stage">
          <div className="cube">
            <div className="face f-1">
              <span className="panel-num">01</span>
              <span className="panel-label">Scan</span>
            </div>
            <div className="face f-2">
              <span className="panel-num">02</span>
              <span className="panel-label">Detect</span>
            </div>
            <div className="face f-3">
              <span className="panel-num">03</span>
              <span className="panel-label">Analyze</span>
            </div>
            <div className="face f-4">
              <span className="panel-num">04</span>
              <span className="panel-label">Neural</span>
            </div>
            <div className="face f-5">
              <span className="panel-num">05</span>
              <span className="panel-label">Deep</span>
            </div>
            <div className="face f-6">
              <span className="panel-num">06</span>
              <span className="panel-label">AI</span>
            </div>
          </div>
          <div className="shadow-floor" />
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  width: 200px;
  height: 200px;

  .container {
    --bg: #8b5cf6;
    --ink: #0f0c29;
    --paper: #ffffff;
    --accent-1: #06b6d4;
    --accent-2: #8b5cf6;
    --accent-3: #ec4899;
    --size: 110px;
    --half: 55px;
    --smooth-snap: cubic-bezier(0.85, 0, 0.15, 1);

    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    perspective: 1500px;
    position: relative;
  }

  .action-rays {
    position: absolute;
    width: 300%;
    height: 300%;
    z-index: -1;
  }

  .stage {
    position: relative;
    width: var(--size);
    height: var(--size);
    transform-style: preserve-3d;
    animation: stageJump 4s var(--smooth-snap) infinite;
  }

  @keyframes stageJump {
    0%, 100% { transform: scale(1) rotateX(-20deg) rotateY(0deg); }
    50% { transform: scale(1.3) rotateX(160deg) rotateY(180deg); }
  }

  .cube {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    animation: autoRotate 8s linear infinite;
  }

  @keyframes autoRotate {
    to { transform: rotateY(360deg) rotateZ(360deg); }
  }

  .face {
    position: absolute;
    width: 100%;
    height: 100%;
    background: var(--paper);
    border: 4px solid var(--ink);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    backface-visibility: visible;
    overflow: hidden;
    box-shadow: 8px 8px 0 var(--ink);
  }

  .f-1 { transform: rotateY(0deg) translateZ(var(--half)); background: var(--accent-1); }
  .f-2 { transform: rotateY(180deg) translateZ(var(--half)); background: var(--accent-2); color: #fff; }
  .f-3 { transform: rotateY(90deg) translateZ(var(--half)); background: var(--accent-3); }
  .f-4 { transform: rotateY(-90deg) translateZ(var(--half)); background: var(--paper); }
  .f-5 { transform: rotateX(90deg) translateZ(var(--half)); background: #10b981; }
  .f-6 { transform: rotateX(-90deg) translateZ(var(--half)); background: #f97316; }

  .face::before {
    content: "";
    position: absolute;
    width: 150%;
    height: 20px;
    background: var(--ink);
    transform: rotate(-45deg) translateY(-40px);
    opacity: 0.2;
  }

  .panel-num {
    font-family: "Arial Black", sans-serif;
    font-size: 36px;
    color: var(--ink);
    line-height: 1;
    margin: 0;
    transform: skew(-10deg);
    z-index: 2;
  }

  .f-2 .panel-num { color: #fff; }

  .panel-label {
    font-family: "Arial Black", sans-serif;
    font-size: 10px;
    background: var(--ink);
    color: #fff;
    padding: 2px 6px;
    margin-top: 4px;
    text-transform: uppercase;
    z-index: 2;
  }

  .pop-burst {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
  }

  .word {
    position: absolute;
    font-family: "Arial Black", sans-serif;
    font-size: 48px;
    color: var(--paper);
    -webkit-text-stroke: 3px var(--ink);
    text-shadow: 6px 6px 0 var(--accent-2);
    opacity: 0;
    animation: comicFlash 4s var(--smooth-snap) infinite;
  }

  @keyframes comicFlash {
    0%, 48%, 52%, 100% { opacity: 0; transform: scale(0.5) rotate(-20deg); }
    50% { opacity: 1; transform: scale(1.4) rotate(5deg); }
  }

  .shadow-floor {
    position: absolute;
    bottom: -80px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 30px;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 50%;
    filter: blur(8px);
    animation: shadowPulse 4s var(--smooth-snap) infinite;
  }

  @keyframes shadowPulse {
    0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.5; }
    50% { transform: translateX(-50%) scale(0.4); opacity: 0.1; }
  }
`;

export default Loader;
