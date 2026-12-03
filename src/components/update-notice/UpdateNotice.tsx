import {
  HelpAction,
  HelpIntro,
  HelpModalContainer,
  HelpOverlay,
  HelpTitle,
} from "../help-modal/HelpModal.styled";
import { UpdateLaterButton } from "./UpdateNotice.styles";

interface UpdateNoticeProps {
  onDismiss: () => void;
  onUpdate: () => void;
}

function UpdateNotice({ onDismiss, onUpdate }: UpdateNoticeProps) {
  return (
    <HelpOverlay onClick={onDismiss}>
      <HelpModalContainer onClick={(event) => event.stopPropagation()}>
        <HelpTitle>نسخهٔ جدید فکر بکر آماده است</HelpTitle>
        <HelpIntro>
          برای دریافت آخرین نسخه، صفحهٔ بازی را در کافه‌بازار باز کن.
        </HelpIntro>
        <HelpAction type="button" onClick={onUpdate}>
          رفتن به کافه‌بازار
        </HelpAction>
        <UpdateLaterButton type="button" onClick={onDismiss}>
          بعداً
        </UpdateLaterButton>
      </HelpModalContainer>
    </HelpOverlay>
  );
}

export default UpdateNotice;
