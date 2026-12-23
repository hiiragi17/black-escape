/**
 * ゲームを読み込んでいる間の表示。
 * JavaScript が届かないときにも出せるよう、待ち時間は CSS で計り、読み直しはただのリンクにする
 */
export function GameLoading() {
  return (
    <main className="flex h-dvh flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      {/* すぐ読み込めたときに、ちらつかないよう少しだけ待つ */}
      <p role="status" className="text-lg font-semibold animate-[appear_0s_200ms_both]">
        読み込んでいます…
      </p>
      <div className="mt-6 animate-[appear_0s_8s_both]">
        <p className="leading-relaxed text-gray-300">
          時間がかかっています。
          <span className="inline-block">通信の状態を確かめてください。</span>
        </p>
        {/* 空の href は今の URL を開き直す（「最初から」の目印も残る） */}
        <a
          href=""
          className="mt-4 inline-block rounded-lg border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          もう一度読み込む
        </a>
      </div>
    </main>
  );
}
