import Link from 'next/link';
import { useRef } from 'react';
import { BgmControls } from '@/components/BgmControls';
import { TextSpeedField } from '@/components/TextSpeedField';
import { useCanSave } from '@/lib/progress';

/** ゲーム中のメニュー。開いている間、うしろの画面は操作できない */
export function GameMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canSave = useCanSave();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="min-h-11 min-w-11 whitespace-nowrap rounded-full border border-white/30 px-3 text-xs font-medium text-gray-200 hover:bg-white/10"
      >
        ☰<span className="max-sm:sr-only"> メニュー</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="game-menu-title"
        // 枠の外（背景）を押したら閉じる
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-white/30 bg-slate-950 text-white backdrop:bg-black/70"
      >
        <div className="space-y-6 p-6">
          <h2 id="game-menu-title" className="text-xl font-bold">
            メニュー
          </h2>
          <div>
            <BgmControls />
          </div>
          <TextSpeedField legendClassName="mb-2 font-semibold" />
          <div className="space-y-3 text-center font-semibold">
            <button
              type="button"
              onClick={close}
              className="w-full rounded-lg bg-amber-400 px-6 py-3 text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              ゲームに戻る
            </button>
            <Link
              href="/"
              className="block rounded-lg border border-white/40 px-6 py-3 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              タイトルへ戻る
            </Link>
            <small className="block text-sm font-normal text-gray-300">
              {canSave
                ? '途中経過は自動で保存されます'
                : 'このブラウザでは途中経過を保存できません。ページを閉じると、最初からになります'}
            </small>
          </div>
        </div>
      </dialog>
    </>
  );
}
