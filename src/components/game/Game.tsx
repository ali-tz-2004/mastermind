import React, { useCallback, useEffect, useState } from "react";
import { ColorsCells } from "../../utils/Colors";
import {
  ICell,
  IPuzzleCell,
  IColor,
  ICheck,
  GameOver,
  InnerCell,
  InnerResultCell,
  Colors,
  ColorsResult,
  Difficulty,
} from "../../utils/Models";
import { getRandomInt } from "../../utils/Utils";
import HelpModal from "../help-modal/HelpModal";
import {
  Main,
  Panel,
  HelpButton,
  PlayGame,
  Nuts,
  Nut,
  Tag,
  Check,
  IconImage,
  NutsSmall,
  NutSmall,
  NutSmallOut,
  TagsPanel,
  TagCell,
  EndGame,
  BackButton,
  Score,
  GameGuide,
} from "./Game.styles";
import { FaArrowLeft, FaCircleCheck } from "react-icons/fa6";
import { calculateScore } from "../../utils/Score";
import { getBestScore, updateBestScore } from "../../utils/BestScore";
import { showTapsellInterstitial } from "../../utils/TapsellAds";

interface GameProps {
  difficulty: Difficulty;
  onBackToMenu: () => void;
}

interface CellFocus {
  row: number;
  cell: number;
}

const Game = ({ difficulty, onBackToMenu }: GameProps) => {
  const countCellsChild = 4;

  const [cells, setCells] = useState<ICell[][]>([]);
  const [cellsPuzzle, setCellsPuzzle] = useState<IPuzzleCell[]>([]);
  const [colorCell, setColorCell] = useState<IColor>();
  const [level, setLevel] = useState<number>(1);
  const [indexCell, setIndexCell] = useState<number>(0);
  const [checked, setChecked] = useState<ICheck[]>([]);

  const [selectedKey, setSelectedKey] = useState<number>();
  const [selectedCell, setSelectedCell] = useState<CellFocus>();
  const [interactionHint, setInteractionHint] = useState("");
  const [gameOver, setGameOver] = useState<GameOver>(GameOver.Playing);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(getBestScore(difficulty));

  const difficultyConfig = {
    easy: {
      colorCount: 4,
      attempts: 10,
    },
    normal: {
      colorCount: 4,
      attempts: 8,
    },
    hard: {
      colorCount: 4,
      attempts: 6,
    },
  };

  const currentDifficulty = difficultyConfig[difficulty];

  const SelectCell = (isChecked: boolean, key: number) => {
    if (isChecked) {
      const cell = ColorsCells.find((x) => x.key === key);
      setColorCell(cell);
      setSelectedKey(key);
      setInteractionHint("حالا یکی از خانه‌های خط‌چین را لمس کن.");
    }
  };

  const showActiveChecked = (index: number) => {
    let temp = [...checked];
    let check = temp.find((x) => x.index === index);
    check!.visible = true;
    setChecked(temp);
  };

  const fillSelectCell = (
    index: number,
    indexParent: number,
    indexChild: number,
  ) => {
    if (gameOver === GameOver.Win || gameOver === GameOver.Lose) return;

    const temp = [...cells];

    if (temp[index][indexParent].isDone) return;

    if (temp[index][indexParent].index !== level) return;

    setSelectedCell({ row: index, cell: indexChild });

    if (!colorCell) {
      setInteractionHint("اول یکی از رنگ‌های پایین صفحه را انتخاب کن.");
      return;
    }

    temp[index][indexParent].mainCells[indexChild].StatusColor = colorCell.value;

    const isChecked = temp[index][indexParent].mainCells.some(
      (x) => !x.StatusColor,
    );

    if (!isChecked) {
      temp[index][indexParent].isFill = true;
      showActiveChecked(temp[index][indexParent].index);
      setIndexCell(index);
      setInteractionHint("حدست آماده است؛ دکمهٔ تیک را برای بررسی بزن.");
    } else {
      setInteractionHint("خانه پر شد؛ خانه‌های خط‌چین باقی‌مانده را انتخاب کن.");
    }

    setCells(temp);
  };

  const fillDesignCells = useCallback(() => {
    let tempCells: ICell[][] = [];
    let tempCellsChildren: ICell[] = [];
    let tempCheck: ICheck[] = [];

    const countCells = currentDifficulty.attempts;
    const countCheck = currentDifficulty.attempts;
    let marginCount = 10;

    for (let i = countCells; i >= 1; i--) {
      tempCellsChildren = [];

      let mainCells: InnerCell[] = [];
      let resultCells: InnerResultCell[] = [];

      for (let j = 1; j <= countCellsChild; j++) {
        mainCells.push({ Index: j });
        resultCells.push({ Index: j });
      }

      tempCellsChildren.push({
        index: i,
        mainCells,
        resultCells,
        isFill: false,
        isDone: false,
      });

      tempCells.push(tempCellsChildren);
    }

    setCells(tempCells);

    for (let i = 1; i <= countCheck; i++) {
      tempCheck.push({
        index: i,
        margin: marginCount,
        visible: false,
      });

      // Rows are 44px tall with a 4px gap in the mobile-friendly board.
      marginCount += 48;
    }

    setChecked(tempCheck);
  }, [currentDifficulty.attempts]);

  const comparison = (temp: ICell[][]): boolean => {
    let resultIndex = 0;
    const statusColor: Colors[] = [];

    const currentCells = temp[indexCell][0];

    for (let i = 0; i < currentDifficulty.colorCount; i++) {
      const selectedColor = currentCells.mainCells[i].StatusColor;

      if (
        cellsPuzzle[i].StatusColor === selectedColor &&
        selectedColor &&
        !statusColor.includes(selectedColor)
      ) {
        currentCells.resultCells[resultIndex].StatusColor = ColorsResult.Black;

        resultIndex++;
        statusColor.push(selectedColor);
      }
    }

    if (statusColor.length === currentDifficulty.colorCount) {
      return true;
    }

    for (let i = 0; i < currentDifficulty.colorCount; i++) {
      const selectedColor = currentCells.mainCells[i].StatusColor;

      if (
        selectedColor &&
        cellsPuzzle.some((x) => x.StatusColor === selectedColor) &&
        !statusColor.includes(selectedColor)
      ) {
        currentCells.resultCells[resultIndex].StatusColor = ColorsResult.White;

        resultIndex++;
        statusColor.push(selectedColor);
      }
    }

    return false;
  };

  const onCheck = (index: number) => {
    if (gameOver !== GameOver.Playing) return;

    const currentCheck = checked.find((x) => x.index === index);

    if (!currentCheck?.visible) return;

    const temp = [...cells];
    temp[indexCell][0].isDone = true;

    currentCheck.visible = false;
    setChecked([...checked]);

    const currentScore = calculateScore(difficulty, level);
    setScore(currentScore);

    const isWin = comparison(temp);

    setCells(temp);

    if (isWin) {
      setGameOver(GameOver.Win);

      const newBestScore = updateBestScore(difficulty, currentScore);

      setBestScore(newBestScore);

      return;
    }

    if (index === currentDifficulty.attempts) {
      setGameOver(GameOver.Lose);
      return;
    }

    setLevel(level + 1);
    setSelectedCell(undefined);
    setInteractionHint("رنگ بعدی را انتخاب کن و خانه‌های خط‌چین را پر کن.");
  };

  const reset = () => {
    const temp = [...cells];
    for (let i = 0; i < currentDifficulty.attempts; i++) {
      for (let j = 0; j < countCellsChild; j++) {
        temp[i][0].mainCells[j].StatusColor = undefined;
        temp[i][0].resultCells[j].StatusColor = undefined;
        temp[i][0].isFill = false;
        temp[i][0].isDone = false;
      }
    }
    setCells(temp);

    let tempCheck: ICheck[] = [...checked];
    for (let i = 0; i < currentDifficulty.attempts; i++) {
      tempCheck[i].visible = false;
    }
    setChecked(tempCheck);

    setSelectedKey(undefined);
    setSelectedCell(undefined);
    setInteractionHint("اول یک رنگ انتخاب کن، بعد خانه‌های خط‌چین را پر کن.");
  };

  const playAgain = () => {
    reset();
    setColorCell(undefined);
    setGameOver(GameOver.Playing);
    setIndexCell(0);
    setLevel(1);
    setScore(0);
    fillPuzzleCells();
  };

  const handlePlayAgain = () => {
    void showTapsellInterstitial();
    playAgain();
  };

  const handleReturnToMenu = () => {
    void showTapsellInterstitial();
    onBackToMenu();
  };

  const getRandomColors = useCallback(
    (
      colorCount: number = countCellsChild,
      temp: IColor[] = [],
      index: number = 0,
    ): IColor[] => {
      if (temp.length === colorCount) return temp;

      const randomColorKey = getRandomInt(ColorsCells.length);

      if (temp.some((x) => x.key === randomColorKey)) {
        return getRandomColors(colorCount, temp, index);
      }
      temp[index] = ColorsCells.find((x) => x.key === randomColorKey)!;
      return getRandomColors(colorCount, temp, index + 1);
    },
    [],
  );

  const fillPuzzleCells = useCallback(() => {
    let puzzleCell: IPuzzleCell[] = [];
    let randomColors = getRandomColors(currentDifficulty.colorCount);

    randomColors.forEach((element, i) => {
      puzzleCell.push({
        index: i,
        StatusColor: element.value,
      });
    });

    setCellsPuzzle(puzzleCell);
  }, [getRandomColors, currentDifficulty.colorCount]);

  useEffect(() => {
    fillDesignCells();
    fillPuzzleCells();
  }, [fillDesignCells, fillPuzzleCells]);

  const activeRow = cells
    .flat()
    .find((row) => row.index === level && !row.isDone);
  const activeRowIsComplete =
    activeRow?.mainCells.every((cell) => Boolean(cell.StatusColor)) ?? false;
  const colorLabels: Record<Colors, string> = {
    [Colors.Red]: "قرمز",
    [Colors.Green]: "سبز",
    [Colors.White]: "سفید",
    [Colors.Blue]: "آبی",
    [Colors.Yellow]: "زرد",
    [Colors.Black]: "مشکی",
  };

  return (
    <Main>
      <Panel>
        <BackButton
          type="button"
          onClick={onBackToMenu}
          aria-label="بازگشت به منو"
        >
          <FaArrowLeft size={12} />
          <span>منو</span>
        </BackButton>
        <Score>
          <span>امتیاز: {score}</span>
          <span>بهترین امتیاز: {bestScore}</span>
        </Score>
        <HelpButton
          type="button"
          onClick={() => setIsHelpOpen(true)}
          aria-label="راهنمای بازی"
        >
          ?
        </HelpButton>

        <PlayGame>
          <Nuts>
            {cellsPuzzle.map((x) => (
              <Nut
                key={x.index}
                type="button"
                $isSecret
                disabled
                aria-label={`رنگ مخفی ${x.index + 1}`}
                backgroundColorCell={
                  gameOver === GameOver.Playing ? undefined : x.StatusColor
                }
              />
            ))}
            {cells?.map((z, index) =>
              z.map((y, indexParent) =>
                y.mainCells.map((x, indexChild) => (
                  <Nut
                    key={x.Index}
                    type="button"
                    disabled={
                      y.isDone ||
                      y.index !== level ||
                      gameOver !== GameOver.Playing
                    }
                    $isTarget={
                      !y.isDone &&
                      y.index === level &&
                      !x.StatusColor &&
                      gameOver === GameOver.Playing
                    }
                    $isFocused={
                      selectedCell?.row === index &&
                      selectedCell?.cell === indexChild
                    }
                    aria-label={`تلاش ${y.index}، خانه ${indexChild + 1}، ${x.StatusColor ? colorLabels[x.StatusColor] : "خالی"}`}
                    aria-pressed={
                      selectedCell?.row === index &&
                      selectedCell?.cell === indexChild
                    }
                    backgroundColorCell={x.StatusColor}
                    onClick={() =>
                      fillSelectCell(index, indexParent, indexChild)
                    }
                  />
                )),
              ),
            )}
            {gameOver === GameOver.Playing ? <Tag></Tag> : null}
            <Check>
              {checked.map((x) =>
                x.visible ? (
                  <IconImage
                    type="button"
                    bottom={x.margin}
                    onClick={() => onCheck(x.index)}
                    key={x.index}
                    aria-label={`بررسی تلاش ${x.index}`}
                  >
                    <FaCircleCheck color="#a52a2a" size={20} />
                  </IconImage>
                ) : null,
              )}
            </Check>
          </Nuts>
          <NutsSmall>
            {cells?.map((z) =>
              z.map((y) =>
                y.resultCells.map((x) => (
                  <NutSmall
                    key={x.Index}
                    className={
                      y.index > currentDifficulty.attempts ? "empty" : ""
                    }
                  >
                    {x.StatusColor ? (
                      <NutSmallOut
                        backgroundColorCell={x.StatusColor}
                      ></NutSmallOut>
                    ) : null}
                  </NutSmall>
                )),
              ),
            )}
          </NutsSmall>
        </PlayGame>
        <TagsPanel>
          {ColorsCells.map((x) => (
            <TagCell
              name="tagCell"
              type="radio"
              key={x.key}
              color={x.value}
              checked={selectedKey === x.key}
              aria-label={`انتخاب رنگ ${colorLabels[x.value]}`}
              onChange={(e) => SelectCell(e.target.checked, x.key)}
            ></TagCell>
          ))}
        </TagsPanel>
        {gameOver === GameOver.Playing && (
          <GameGuide role="status" aria-live="polite">
            {interactionHint ||
              (activeRowIsComplete
                ? "حدست آماده است؛ دکمهٔ تیک را برای بررسی بزن."
                : colorCell
                  ? "حالا یکی از خانه‌های خط‌چین را لمس کن."
                  : "اول یک رنگ انتخاب کن، بعد خانه‌های خط‌چین را پر کن.")}
          </GameGuide>
        )}
        {gameOver === GameOver.Win ? (
          <EndGame>
            <div className="gameOver">برنده شدید!</div>
            <div className="buttons">
              <button onClick={handlePlayAgain}>بازی دوباره</button>
              <button onClick={handleReturnToMenu}>بازگشت به منو</button>
            </div>
          </EndGame>
        ) : null}

        {gameOver === GameOver.Lose ? (
          <EndGame>
            <div className="gameOver">باختید!</div>

            <div className="buttons">
              <button onClick={handlePlayAgain}>بازی دوباره</button>
              <button onClick={handleReturnToMenu}>بازگشت به منو</button>
            </div>
          </EndGame>
        ) : null}
      </Panel>
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </Main>
  );
};

export default Game;
