import styled, { keyframes } from "styled-components";

import imgPanel from "../../assets/images/Panel.jpg";
import imgBackground from "../../assets/images/Background.jpg";

import { Colors, ColorsResult } from "../../utils/Models";

interface INut {
  backgroundColorCell?: Colors;
  $isTarget?: boolean;
  $isFocused?: boolean;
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

  height: 100vh;
`;

export const Panel = styled.div`
  width: 300px;

  background-image: url(${imgPanel});

  padding: 20px;

  box-shadow: 10px 10px 30px 10px #000000cc;

  position: relative;

  outline: 5px solid #ffffff54;
`;

export const PlayGame = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const Nuts = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr 1fr 1fr;

  row-gap: 20px;
  column-gap: 10px;

  padding: 10px;
`;

export const NutsSmall = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr 1fr 1fr;

  row-gap: 25px;
  column-gap: 10px;

  padding: 10px;
  padding-top: 53px;

  .empty {
    opacity: 0;
  }
`;

export const Nut = styled.div<INut>`
  position: relative;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
  touch-action: manipulation;

  height: 20px;
  width: 20px;

  border-radius: 50%;

  background-image: url(${imgBackground});

  box-shadow:
    inset 5px 5px 5px 2px #000,
    2px 2px 5px 1px #000000;

  border: 3.5px solid #00000030;

  transition:
    background-color 0.3s,
    box-shadow 0.3s,
    border 0.3s;

  ${({ backgroundColorCell }) =>
    backgroundColorCell &&
    `
      background: #fff;

      box-shadow:
        inset -2px -2px 5px 6px ${backgroundColorCell},
        2px 2px 5px 1px #000;

      border: 0 solid ${backgroundColorCell};
    `}

  &::after {
    content: "";
    position: absolute;
    inset: -5px;
    border: 1.5px dashed transparent;
    border-radius: 50%;
    pointer-events: none;
    transition: border 150ms ease, box-shadow 150ms ease, transform 150ms ease;
  }

  ${({ $isTarget }) =>
    $isTarget &&
    `
      &::after {
        border-color: rgba(39, 186, 212, 0.72);
      }
    `}

  ${({ $isFocused }) =>
    $isFocused &&
    `
      &::after {
        border: 1.5px solid #8cebf7;
        box-shadow: 0 0 5px 1px rgba(39, 186, 212, 0.58);
        transform: scale(1.08);
      }
    `}

  cursor: pointer;

  color: white;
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
  height: 50px;
  width: 100%;

  background-image: url(${imgPanel});

  box-shadow: inset 3px 3px 5px 1px ${shadowColor};

  top: 25px;
  left: 20px;

  margin-top: 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 20px;
`;

export const TagCell = styled.input<ITagCell>`
  all: unset;

  height: 20px;
  width: 20px;

  border-radius: 50%;

  background: #fff;

  box-shadow: ${({ color }) =>
    `inset -2px -2px 5px 6px ${color}, 2px 2px 5px 1px #000`};

  cursor: pointer;

  transition: transform 200ms;

  &:hover {
    transform: scale(1.1);
  }

  &:checked {
    outline: 5px solid #27bad4;
  }
`;

export const Check = styled.button`
  position: absolute;

  right: 10px;
  bottom: 89px;
`;

export const IconImage = styled.div<IIconImage>`
  position: absolute;

  bottom: ${({ bottom }) => `${bottom}px`};
  right: 120px;

  display: flex;
  align-items: center;
  justify-content: center;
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
