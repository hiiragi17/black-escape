'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Background } from '@/components/Background';
import { omikuji, punched, redrawRemarks, type Omikuji } from '@/data/omikuji';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300';
const PRIMARY = `rounded-lg bg-amber-400 px-8 py-4 text-center text-xl font-bold text-slate-950 transition-colors hover:bg-amber-300 ${FOCUS}`;
const SECONDARY = `rounded-lg border border-white/40 px-8 py-3 text-center font-semibold transition-colors hover:bg-white/10 ${FOCUS}`;

const share = (body: string) => {
  const text = `${body}\n\n#ブラック企業からの脱出`;
  const url = `${window.location.origin}/omikuji`;
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    '_blank',
    'width=550,height=420'
  );
};

export default function OmikujiPage() {
  const [result, setResult] = useState<Omikuji | null>(null);
  const [count, setCount] = useState(0);
  const [isPunched, setPunched] = useState(false);
  const remark = redrawRemarks.findLast((r) => count >= r.from);

  // 引き直したときに、同じものが続けて出ないようにする
  const draw = () => {
    // 殴った後は、最初から引き直す
    const next = isPunched ? 1 : count + 1;
    const rest = omikuji.filter((o) => o !== result);
    setResult(rest[Math.floor(Math.random() * rest.length)]);
    setCount(next);
    setPunched(false);
  };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <Background src="/images/bg/bad_end_office.jpg" />
      <div
        className={`absolute inset-0 -z-10 transition-colors duration-500 ${isPunched ? 'bg-black/90' : 'bg-black/50'}`}
      />

      <div className="mx-auto w-full max-w-md px-6 pb-12 pt-4 text-white">
        <Link href="/" className={`inline-block py-3 text-gray-300 hover:text-white ${FOCUS}`}>
          ← トップページに戻る
        </Link>
        <h1 className="mt-2 text-center text-3xl font-black">
          部長<span className="text-amber-400">おみくじ</span>
        </h1>

        <div aria-live="polite">
          {isPunched ? (
            <div className="mt-6 rounded-lg border border-red-400/50 bg-black/60 px-5 py-6 text-center">
              <p className="leading-relaxed text-gray-300">{punched.text}</p>
              <p className="mt-5 text-5xl font-black text-red-400">{punched.luck}</p>
              <p className="mt-5 break-keep text-lg leading-relaxed">{punched.words}</p>
            </div>
          ) : result ? (
            <>
              <div className="mt-6 rounded-lg border border-white/30 bg-black/50 px-5 py-6 text-center">
                <p className="text-5xl font-black text-amber-400">{result.luck}</p>
                <p className="mt-5 text-left text-lg leading-relaxed">「{result.words}」</p>
                <p className="mt-5 text-sm text-gray-300">ラッキーアイテム：{result.item}</p>
              </div>
              {remark && <p className="mt-4 leading-relaxed text-amber-200">部長「{remark.words}」</p>}
            </>
          ) : (
            <p className="mt-6 break-keep text-center leading-relaxed text-gray-300">
              部長が、今年の運勢を
              <wbr />
              勝手に決めてくれます。
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <button type="button" onClick={draw} className={PRIMARY}>
            {result ? 'もう一度引く' : 'おみくじを引く'}
          </button>
          {result && !isPunched && (
            <button
              type="button"
              onClick={() => setPunched(true)}
              className={`rounded-lg border border-red-400/70 px-8 py-3 text-center font-bold text-red-300 transition-colors hover:bg-red-500/20 ${FOCUS}`}
            >
              よし殴ろう
            </button>
          )}
          {result && (
            <button
              type="button"
              onClick={() =>
                share(
                  isPunched
                    ? `部長おみくじは【${punched.luck}】\n${punched.words}`
                    : `部長おみくじは【${result.luck}】\n「${result.words}」\nラッキーアイテム：${result.item}`
                )
              }
              className={SECONDARY}
            >
              Xでシェア
            </button>
          )}
          <Link href="/" className={SECONDARY}>
            ゲームで遊ぶ
          </Link>
        </div>
      </div>
    </main>
  );
}
