import styled, { keyframes } from "styled-components";

import imgPanel from "../../assets/images/Panel.jpg";
import imgBackground from "../../assets/images/Background.jpg";

import { Colors, ColorsResult } from "../../utils/Models";

interface INut {
  backgroundColorCell?: Colors;
  $isTarget?: boolean;
  $isFocused?: boolean;
  $isSecret?: boolean;
}

interface INutResult {
  marginBottom?: number;
  backgroundColorCell?: ColorsResult;
}

interface ITagCell {
  color: string;
}

interface IIconImage {
  bottom: number;
}

const shadowColor = "#000000a8";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.8);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const show = keyframes`
  0% {
    opacity: 0.5;
    transform: scale(0);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

export const Main = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  min-height: 100vh;
  min-height: 100dvh;
  padding: 76px 12px 24px;
`;

export const Panel = styled.div`
  width: min(100%, 380px);

  background-image: url(${imgPanel});

  padding: 16px;
  border-radius: 16px;

  box-shadow: 0 16px 38px 8px #000000cc;

  position: relative;

  outline: 2px solid #ffffff54;

  @media (max-height: 700px) {
    margin-top: 12px;
    margin-bottom: 12px;
  }
`;

export const PlayGame = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 54px;
  align-items: start;
  gap: 4px;
`;

export const Nuts = styled.div`
  display: grid;

  grid-template-columns: repeat(4, minmax(0, 1fr));
  justify-items: center;
  align-items: center;

  row-gap: 4px;
  column-gap: 2px;

  padding: 4px 0;
  position: relative;
`;

export const NutsSmall = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 10px);
  justify-content: center;
  gap: 26px 3px;

  width: 54px;
  padding-top: 54px;

  .empty {
    opacity: 0;
  }
`;

export const Nut = styled.button<INut>`
  appearance: none;
  width: ${({ $isSecret }) => ($isSecret ? "30px" : "44px")};
  height: ${({ $isSecret }) => ($isSecret ? "30px" : "44px")};
  padding: 0;
  display: grid;
  place-items: center;
  border: 2px solid transparent;
  border-radius: 10px;
  background: transparent;
  touch-action: manipulation;
  cursor: pointer;

  &::before {
    content: "";
    display: block;
    width: ${({ $isSecret }) => ($isSecret ? "25px" : "26px")};
    height: ${({ $isSecret }) => ($isSecret ? "25px" : "26px")};
    border: 3px solid #00000030;
    border-radius: 50%;
    background-image: url(${imgBackground});
    box-shadow: inset 4px 4px 5px 2px #000, 2px 2px 5px 1px #000000a8;
    transition: background 0.2s ease, transform 0.2s ease;
  }

  ${({ backgroundColorCell }) =>
    backgroundColorCell &&
    `
      &::before {
        border-color: transparent;
        background: radial-gradient(circle at 35% 30%, #ffffffb0 0%, ${backgroundColorCell} 38%, ${backgroundColorCell} 72%, #151515 100%);
        box-shadow: inset -2px -2px 5px 1px #00000066, 2px 2px 5px 1px #000;
      }
    `}

  ${({ $isTarget }) =>
    $isTarget &&
    `
      border: 2px dashed #44d8ed;
      background: #27bad41c;
    `}

  ${({ $isFocused }) =>
    $isFocused &&
    `
      border: 2px solid #ffffff;
      background: #27bad433;
      box-shadow: 0 0 0 2px #27bad4;
    `}

  &:focus-visible {
    outline: 3px solid #ffffff;
    outline-offset: 2px;
  }

  &:disabled {
    cursor: default;
  }

  &:not(:disabled):active::before {
    transform: scale(0.86);
  }
`;

export const NutSmall = styled.div<INutResult>`
  height: 10px;
  width: 10px;

  border-radius: 50%;

  background-image: url(${imgBackground});

  box-shadow: inset 2px 2px 2px 1px #000;

  margin-bottom: ${({ marginBottom }) => `${marginBottom}px`};

  border: 2px solid #00000030;

  position: relative;

  animation: ${fadeIn} 300ms ease-in-out;
`;

export const NutSmallOut = styled.div<INutResult>`
  position: absolute;

  background-color: ${({ backgroundColorCell }) =>
    backgroundColorCell === ColorsResult.White ? "#fff" : "#494949"};

  height: 11px;
  width: 11px;

  border-radius: 50%;

  top: -3px;
  left: -3px;

  box-shadow:
    inset -2px -2px 5px 0.5px
      ${({ backgroundColorCell }) => backgroundColorCell},
    5px 5px 5px 1px #000;

  animation: ${fadeIn} 300ms ease-in-out;
`;

export const Tag = styled.div`
  position: absolute;

  height: 30px;
  width: 140px;

  background-image: url(${imgPanel});

  box-shadow: 3px 3px 5px 1px ${shadowColor};

  top: 25px;
  left: 20px;
`;

export const TagsPanel = styled.div`
  min-height: 58px;
  width: 100%;

  background-image: url(${imgPanel});

  box-shadow: inset 3px 3px 5px 1px ${shadowColor};

  margin-top: 12px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  padding: 6px;
  border-radius: 12px;
`;

export const TagCell = styled.input<ITagCell>`
  all: unset;

  appearance: none;
  height: clamp(34px, 11vw, 40px);
  width: clamp(34px, 11vw, 40px);

  border-radius: 50%;

  background: #fff;

  box-shadow: ${({ color }) =>
    `inset -2px -2px 5px 6px ${color}, 2px 2px 5px 1px #000`};
  border: 2px solid rgba(255, 255, 255, 0.22);

  cursor: pointer;

  transition: transform 200ms;

  &:hover {
    transform: scale(1.1);
  }

  &:checked {
    outline: 3px solid #4ce3fa;
    outline-offset: 2px;
    transform: scale(1.08);
  }

  &:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
`;

export const GameGuide = styled.p`
  min-height: 42px;
  margin-top: 10px;
  padding: 10px 12px;
  border: 1px solid rgba(68, 216, 237, 0.48);
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.58);
  color: #fff;
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
  direction: rtl;
`;

export const Check = styled.div`
  position: absolute;

  right: 10px;
  bottom: 86px;
`;

export const IconImage = styled.button<IIconImage>`
  position: absolute;

  bottom: ${({ bottom }) => `${bottom}px`};
  right: 112px;

  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 2px #a52a2a, 0 3px 8px #000;

  &:focus-visible {
    outline: 3px solid #44d8ed;
    outline-offset: 3px;
  }
`;

export const EndGame = styled.div`
  height: 100%;
  width: 100%;

  position: absolute;

  top: 0;
  left: 0;

  background-color: #000;

  opacity: 75%;

  color: white;

  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: center;

  text-align: center;

  animation: ${show} 150ms ease-in-out;

  transition:
    opacity 500ms ease-in-out,
    transform 500ms ease-in-out;

  direction: rtl;

  .gameOver {
    font-size: 50px;
  }

  .buttons {
    display: flex;
    flex-direction: column;
    gap: 4px;

    button {
      margin-top: 1rem;

      background-color: transparent;

      border: 3px solid #fff;

      padding: 7px 18px;

      border-radius: 10px;

      color: #fff;

      cursor: pointer;
    }
  }
`;

export const HelpButton = styled.button`
  position: absolute;

  top: 8px;
  right: 8px;

  width: 24px;
  height: 24px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 2px solid #ffffff80;

  border-radius: 50%;

  background: #00000040;

  color: #fff;

  font-size: 15px;
  font-weight: bold;

  cursor: pointer;

  transition:
    background-color 150ms ease,
    transform 150ms ease,
    border-color 150ms ease;

  &:hover {
    background: #00000070;

    border-color: #fff;

    transform: scale(1.1);
  }
`;

export const BackButton = styled.button`
  position: absolute;
  top: -44px;
  left: 0px;

  display: flex;
  align-items: center;
  gap: 6px;

  padding: 6px 10px;

  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;

  background: rgba(0, 0, 0, 0.74);
  color: rgba(255, 255, 255, 0.75);

  font-size: 13px;
  cursor: pointer;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.88);
    border-color: rgba(255, 255, 255, 0.28);
    color: #fff;
  }

  &:active {
    background: rgba(0, 0, 0, 0.95);
    transform: scale(0.97);
  }
`;

export const Score = styled.div`
  position: absolute;
  top: -38px;
  right: 0;

  display: flex;
  gap: 16px;

  color: #fff;
  font-size: 14px;
  font-weight: 600;

  direction: rtl;
`;
