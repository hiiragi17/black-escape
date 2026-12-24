import { useRef } from 'react';
import { storyData } from '@/data/story';
import { goBackTo, useProgress } from '@/lib/progress';

/** 今回通った場面の一覧から、選んだ場面に戻ってやり直す */
export function ReplayFromChoice({ className }: { className: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const path = useProgress() ?? [];
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()} className={className}>
        途中から選び直す
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="replay-title"
        // 枠の外（背景）を押したら閉じる
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-white/30 bg-slate-950 text-left text-white backdrop:bg-black/70"
      >
        <div className="flex max-h-[calc(100dvh-4rem)] flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="replay-title" className="text-xl font-bold text-balance">
              どこから選び直す？
            </h2>
            <button
              type="button"
              onClick={close}
              className="min-h-11 min-w-11 shrink-0 rounded-full border border-white/30 px-3 text-sm hover:bg-white/10"
            >
              閉じる
            </button>
          </div>
          <ol className="min-h-0 space-y-2 overflow-y-auto">
            {path.slice(0, -1).map((id, i) => {
              const chosen = storyData[id].choices.find((c) => c.next === path[i + 1]);
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => goBackTo(i)}
                    className="block w-full rounded-lg border border-white/30 px-4 py-3 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white text-left"
                  >
                    <span className="block font-semibold">{storyData[id].title}</span>
                    {chosen && <span className="mt-1 block text-sm font-normal text-gray-300">選んだ答え：{chosen.text}</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </dialog>
    </>
  );
}
