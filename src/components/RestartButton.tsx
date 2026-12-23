import Link from 'next/link';
import { useRef } from 'react';
import { NEW_GAME_URL, resetProgress } from '@/lib/progress';

const BUTTON =
  'block w-full rounded-lg px-6 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4';

/** 途中経過があるときの「はじめから」。消してよいかを確かめてから始める */
export function RestartButton({ className }: { className: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()} className={className}>
        はじめから
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="restart-title"
        aria-describedby="restart-description"
        // 枠の外（背景）を押したら閉じる
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-white/30 bg-slate-950 text-white backdrop:bg-black/70"
      >
        <div className="p-6">
          <h2 id="restart-title" className="text-xl font-bold">
            最初から始めますか？
          </h2>
          <p id="restart-description" className="mt-3 leading-relaxed text-gray-300">
            今の続きは消えて、元に戻せません。見つけたエンディングの記録は残ります。
          </p>
          <div className="mt-6 space-y-3 text-center font-semibold">
            <button
              type="button"
              onClick={close}
              className={`${BUTTON} bg-amber-400 text-slate-950 hover:bg-amber-300 focus-visible:outline-amber-300`}
            >
              やめる
            </button>
            <Link
              href={NEW_GAME_URL}
              onClick={resetProgress}
              className={`${BUTTON} border border-white/40 hover:bg-white/10 focus-visible:outline-white`}
            >
              最初から始める
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
