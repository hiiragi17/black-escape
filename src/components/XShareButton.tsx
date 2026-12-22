import { getEndingConfig } from '@/data/metadata-config';

interface ShareButtonProps {
  endingId: string; // 新しい構造: endingIdのみ
  customText?: string;
  className?: string;
}

export const XShareButton = ({ endingId, customText, className }: ShareButtonProps) => {
  const handleShare = () => {
    const baseUrl = window.location.origin;
    
    // 設定ファイルからデータを取得（1つの引数のみ）
    const config = getEndingConfig(endingId);
    
    // カスタムテキストまたは設定からのテキストを使用
    const shareText = customText || config.shareText;
    
    const fullText = `${config.emoji} ${shareText}\n\n#ブラック企業からの脱出\n\nあなたも挑戦してみませんか？`;
    
    // エンディングIDをクエリに付与してトップページへ（動的OGP/Twitterカード対応）
    const shareUrl = `${baseUrl}/?ending=${endingId}`;
    
    const encodedText = encodeURIComponent(fullText);
    const encodedUrl = encodeURIComponent(shareUrl);
    
    // X（旧Twitter）のシェアURL
    const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
    
    // 新しいウィンドウで開く
    window.open(twitterShareUrl, '_blank', 'width=550,height=420');
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={className}
    >
      <svg 
        aria-hidden
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="currentColor"
        className="text-white flex-shrink-0"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
      <span>Xでシェア</span>
    </button>
  );
};