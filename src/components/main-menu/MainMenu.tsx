import { useEffect, useState } from "react";
import { Difficulty } from "../../utils/Models";
import HelpModal from "../help-modal/HelpModal";
import {
  DifficultyText,
  Logo,
  MainMenuContainer,
  MenuButton,
  MenuButtons,
  Subtitle,
} from "./MainMenu.styles";
import { Capacitor } from "@capacitor/core";
import { App as CapacitorApp } from "@capacitor/app";
import UpdateNotice from "../update-notice/UpdateNotice";
import {
  checkForAppUpdate,
  dismissAppUpdate,
  openBazaarUpdatePage,
} from "../../utils/AppUpdate";

interface MainMenuProps {
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onStartGame: () => void;
}

function MainMenu({
  difficulty,
  onDifficultyChange,
  onStartGame,
}: MainMenuProps) {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [updateVersionCode, setUpdateVersionCode] = useState<number | null>(
    null,
  );
  const difficultyLabels: Record<Difficulty, string> = {
    easy: "آسان",
    normal: "متوسط",
    hard: "سخت",
  };

  useEffect(() => {
    let isMounted = true;
    checkForAppUpdate().then((versionCode) => {
      if (isMounted && versionCode !== null) {
        setUpdateVersionCode(versionCode);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDismissUpdate = () => {
    if (updateVersionCode !== null) {
      dismissAppUpdate(updateVersionCode);
    }
    setUpdateVersionCode(null);
  };

  const handleDifficulty = () => {
    const difficulties: Difficulty[] = ["easy", "normal", "hard"];

    const currentIndex = difficulties.indexOf(difficulty);
    const nextIndex = (currentIndex + 1) % difficulties.length;

    onDifficultyChange(difficulties[nextIndex]);
  };

  const handleExit = async () => {
    if (Capacitor.isNativePlatform()) {
      await CapacitorApp.exitApp();
    }
  };

  return (
    <MainMenuContainer>
      <Logo>فکر بکر</Logo>

      <Subtitle>رمز مخفی را پیدا کن!</Subtitle>

      <MenuButtons>
        <MenuButton type="button" onClick={onStartGame}>
          شروع بازی
        </MenuButton>

        <MenuButton type="button" onClick={handleDifficulty}>
          تعیین سطح سختی
          <DifficultyText>{difficultyLabels[difficulty]}</DifficultyText>
        </MenuButton>

        <MenuButton type="button" onClick={() => setIsHelpOpen(true)}>
          راهنمای بازی
        </MenuButton>

        {Capacitor.isNativePlatform() && (
          <MenuButton type="button" onClick={handleExit}>
            خروج
          </MenuButton>
        )}
      </MenuButtons>
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      {updateVersionCode !== null && (
        <UpdateNotice
          onDismiss={handleDismissUpdate}
          onUpdate={() => void openBazaarUpdatePage()}
        />
      )}
    </MainMenuContainer>
  );
}

export default MainMenu;
