'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Background } from '@/components/Background';
import { luckSlugs, newYear, omikuji, punches, redrawRemarks, resignation, shreddedRemark, type Omikuji } from '@/data/omikuji';
import { getSeenOmikuji, saveSeenOmikuji } from '@/lib/seenOmikuji';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300';
const PRIMARY = `rounded-lg bg-amber-400 px-8 py-4 text-center text-xl font-bold text-slate-950 transition-colors hover:bg-amber-300 ${FOCUS}`;
const SECONDARY = `rounded-lg border border-white/40 px-8 py-3 text-center font-semibold transition-colors hover:bg-white/10 ${FOCUS}`;

const SMALL = `rounded-lg border border-white/40 px-2 py-3 text-center text-sm font-semibold transition-colors hover:bg-white/10 ${FOCUS}`;

const share = (body: string, luck?: string) => {
  const text = `${body}\n\n#ブラック企業からの脱出 #部長おみくじ`;
  const slug = luck && luckSlugs[luck];
  const url = `${window.location.origin}/omikuji${slug ? `?luck=${slug}` : ''}`;
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    '_blank',
    'width=550,height=420'
  );
};

const STRIPS = 9;

const isNewYearsDay = () => {
  const now = new Date();
  return now.getMonth() === 0 && now.getDate() === 1;
};

/** 部長の辞令の形をした、おみくじの紙 */
function Paper({ result }: { result: Omikuji }) {
  return (
    <div className="relative rounded-sm bg-[#fbf8ef] px-5 pb-20 pt-5 text-center text-slate-900 shadow-xl">
      <p className="border-b-2 border-slate-900 pb-2 text-lg font-bold tracking-[0.6em] [text-indent:0.6em]">辞令</p>
      <p className="mt-4 text-5xl font-black">{result.luck}</p>
      <p className="mt-4 text-left text-lg leading-relaxed">「{result.words}」</p>
      {result.item && <p className="mt-4 text-sm text-slate-600">ラッキーアイテム：{result.item}</p>}
      <span
        aria-hidden
        className="absolute bottom-3 right-4 flex h-16 w-16 -rotate-12 items-center justify-center rounded-full border-4 border-red-600 text-lg font-black text-red-600 motion-safe:animate-[omikuji-stamp_0.35s_ease-in_0.25s_backwards]"
      >
        部長
      </span>
    </div>
  );
}

/** 紙を縦に切り分けて、落とす */
function Shredded({ result }: { result: Omikuji }) {
  return (
    <div className="relative">
      {/* 場所を保つための、見えない紙 */}
      <div className="invisible" aria-hidden>
        <Paper result={result} />
      </div>
      {Array.from({ length: STRIPS }, (_, i) => (
        <div
          key={i}
          aria-hidden
          className="pointer-events-none absolute inset-0 motion-safe:animate-[omikuji-shred_1.1s_ease-in_forwards] motion-reduce:hidden"
          style={
            {
              clipPath: `inset(0 ${100 - ((i + 1) * 100) / STRIPS}% 0 ${(i * 100) / STRIPS}%)`,
              animationDelay: `${(i % 3) * 0.08}s`,
              '--tilt': `${((i % 5) - 2) * 7}deg`,
            } as React.CSSProperties
          }
        >
          <Paper result={result} />
        </div>
      ))}
      <p className="absolute inset-0 flex items-center justify-center text-xl font-bold text-amber-200 motion-safe:animate-[appear_0.1s_1.1s_backwards]">
        部長「{shreddedRemark}」
      </p>
    </div>
  );
}

export default function OmikujiPage() {
  const [result, setResult] = useState<Omikuji | null>(null);
  const [count, setCount] = useState(0);
  const [isPunched, setPunched] = useState(false);
  const [punchCount, setPunchCount] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  const [justCompleted, setJustCompleted] = useState(false);
  const resignationRef = useRef<HTMLDivElement>(null);
  const [isShredded, setShredded] = useState(false);
  const [greeted, setGreeted] = useState(false);
  const remark = redrawRemarks.findLast((r) => count >= r.from);
  const punched = punches[(punchCount - 1) % punches.length];
  const collected = omikuji.filter((o) => seen.includes(o.words)).length;

  // そろった回は、退職届が見える所まで画面を送る
  useEffect(() => {
    if (!justCompleted) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resignationRef.current?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
  }, [justCompleted]);

  const punch = () => {
    setPunched(true);
    setPunchCount(punchCount + 1);
  };

  // 引き直したときに、同じものが続けて出ないようにする
  const draw = () => {
    // 殴った後は、最初から引き直す
    const next = isPunched ? 1 : count + 1;
    let drawn = newYear;
    if (!greeted && isNewYearsDay()) {
      setGreeted(true);
    } else {
      const rest = omikuji.filter((o) => o !== result);
      drawn = rest[Math.floor(Math.random() * rest.length)];
    }
    setResult(drawn);
    const before = [...seen, ...getSeenOmikuji()];
    const known = [...new Set([...before, drawn.words])];
    const isAll = (words: string[]) => omikuji.every((o) => words.includes(o.words));
    setJustCompleted(!isAll(before) && isAll(known));
    setSeen(known);
    saveSeenOmikuji(known);
    setShredded(false);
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
          {isPunched && punched ? (
            <div className="mt-6 rounded-lg border border-red-400/50 bg-black/60 px-5 py-6 text-center">
              <p className="leading-relaxed text-gray-300">{punched.text}</p>
              {punched.luck && <p className="mt-5 text-5xl font-black text-red-400">{punched.luck}</p>}
              {punched.words && (
                <p className="mt-5 text-lg leading-relaxed">
                  {/* 文の区切りで折り返す。1文が長ければ、その中でも折り返す */}
                  {punched.words.match(/[^。]+。?/g)?.map((sentence) => (
                    <span key={sentence} className="inline-block">
                      {sentence}
                    </span>
                  ))}
                </p>
              )}
            </div>
          ) : result ? (
            <>
              {/* 引くたびに作り直して、ハンコを押し直す */}
              <div key={count} className="mt-6" data-testid={isShredded ? 'shredded' : 'paper'}>
                {isShredded ? <Shredded result={result} /> : <Paper result={result} />}
              </div>
              {remark && <p className="mt-4 leading-relaxed text-amber-200">部長「{remark.words}」</p>}
              {/* 年始の一枚は数に入らないので、その回は数を出さない */}
              {result !== newYear && (
                <p className="mt-4 text-center text-sm text-gray-300">
                  {omikuji.length}種類中{collected}種類
                </p>
              )}
              {/* 大きく出すのは、そろった回だけ */}
              {justCompleted ? (
                <div ref={resignationRef} className="mt-4 rounded-sm bg-[#fbf8ef] px-5 py-5 text-center text-slate-900 shadow-xl" data-testid="resignation">
                  <p className="border-b-2 border-slate-900 pb-2 text-lg font-bold tracking-[0.4em] [text-indent:0.4em]">退職届</p>
                  <p className="mt-4 leading-relaxed">{resignation.text}</p>
                  <p className="mt-2 leading-relaxed">部長「{resignation.words}」</p>
                </div>
              ) : (
                collected === omikuji.length && (
                  <p className="mt-1 text-center text-sm text-gray-400">{resignation.text}</p>
                )
              )}
            </>
          ) : (
            <p className="mt-6 text-center leading-relaxed text-gray-300">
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
          {result && !isPunched && !isShredded && (result.luck === '凶' || result.luck === '大凶') && (
            <button type="button" onClick={() => setShredded(true)} className={SECONDARY}>
              シュレッダーにかける
            </button>
          )}
          {result && !isPunched && (
            <button
              type="button"
              onClick={punch}
              className={`rounded-lg border border-red-400/70 px-8 py-3 text-center font-bold text-red-300 transition-colors hover:bg-red-500/20 ${FOCUS}`}
            >
              よし殴ろう
            </button>
          )}
          <div className="grid grid-cols-2 gap-3">
            {result && (
              <button
                type="button"
                onClick={() =>
                  share(
                    isPunched && punched
                      ? punched.luck
                        ? `部長おみくじは【${punched.luck}】\n${punched.words}`
                        : punched.text
                      : `部長おみくじは【${result.luck}】\n「${result.words}」${result.item ? `\nラッキーアイテム：${result.item}` : ''}`,
                    isPunched && punched ? punched.luck : result.luck
                  )
                }
                className={SMALL}
              >
                Xでシェア
              </button>
            )}
            <Link href="/" className={`${SMALL} ${result ? '' : 'col-span-2'}`}>
              ゲームで遊ぶ
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
