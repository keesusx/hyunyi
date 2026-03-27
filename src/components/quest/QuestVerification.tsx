import { useState, useRef } from 'react';
import { Quest } from '../../types/quest';
import './QuestVerification.css';

interface QuestVerificationProps {
  quest: Quest;
  onComplete: (verificationData: string | null) => void;
}

export const QuestVerification = ({ quest, onComplete }: QuestVerificationProps) => {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleComplete = (data: string | null) => {
    setShowSuccess(true);
    setTimeout(() => onComplete(data), 800);
  };

  if (showSuccess) {
    return (
      <div className="quest-verification__success">
        <span className="quest-verification__success-icon">🎉</span>
        <p>퀘스트 완료!</p>
      </div>
    );
  }

  if (quest.type === 'CHECK') {
    return (
      <div className="quest-verification">
        <p className="quest-verification__hint">아래 버튼을 눌러 완료 인증을 하세요!</p>
        <button
          className="quest-verification__check-btn"
          onClick={() => handleComplete(null)}
          aria-label="퀘스트 완료"
        >
          <span>완료!</span>
        </button>
      </div>
    );
  }

  if (quest.type === 'PHOTO') {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    };

    return (
      <div className="quest-verification">
        <p className="quest-verification__hint">사진을 찍거나 갤러리에서 선택하세요.</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="quest-verification__file-input"
          aria-label="사진 선택"
        />
        <button
          className="quest-verification__photo-btn"
          onClick={() => fileRef.current?.click()}
        >
          {photoPreview ? (
            <img src={photoPreview} alt="선택된 사진" className="quest-verification__preview" />
          ) : (
            <span>📷 사진 선택</span>
          )}
        </button>
        {photoPreview && (
          <button
            className="quest-verification__submit-btn"
            onClick={() => handleComplete(photoPreview)}
          >
            인증 완료 🎯
          </button>
        )}
      </div>
    );
  }

  // TEXT type
  const MIN_LENGTH = 10;
  return (
    <div className="quest-verification">
      <p className="quest-verification__hint">이웃들과 나눌 이야기를 적어보세요.</p>
      <textarea
        className="quest-verification__textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="최소 10자 이상 입력해주세요..."
        rows={5}
        maxLength={300}
        aria-label="커뮤니티 글 입력"
      />
      <div className="quest-verification__char-count">
        {text.length} / 300
      </div>
      <button
        className="quest-verification__submit-btn"
        onClick={() => handleComplete(text)}
        disabled={text.length < MIN_LENGTH}
      >
        글 작성 완료 ✍️
      </button>
    </div>
  );
};
