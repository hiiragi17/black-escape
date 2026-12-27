'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Background } from '@/components/Background';
import { RestartButton } from '@/components/RestartButton';
import { getEndingConfig } from '@/data/metadata-config';
import { NEW_GAME_URL, resetProgress, useCanContinue } from '@/lib/progress';
import Link from 'next/link';

const PRIMARY =
  'rounded-lg bg-amber-400 px-8 py-4 text-center text-xl font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300';
const SECONDARY =
  'rounded-lg border border-white/40 px-8 py-3 text-center font-semibold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';

// シェア経由で来た人へのお知らせ（SearchParamsを使うため分離）
function SharedEnding() {
  const ending = useSearchParams().get('ending');
  if (!ending) return null;

  const { icon, title, subtitle, color } = getEndingConfig(ending).shareMessage;
  return (
    <div className="mb-8 border-l-2 border-white/40 pl-4 text-sm leading-relaxed">
      <p className={`font-bold ${color}`}>
        {icon} {title}
      </p>
      <p className="text-gray-300">{subtitle}</p>
    </div>
  );
}

export default function Home() {
  const canContinue = useCanContinue();

  return (
    <main className="relative flex min-h-dvh flex-col justify-center overflow-hidden">
      <Background src="/images/bg/night_office.jpg" />
      {/* 背景を暗くして、夜のオフィスの雰囲気と文字の読みやすさを出す */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-slate-950/80 to-slate-950/70 md:to-slate-950/50" />

      <div className="mx-auto w-full max-w-5xl px-6 py-10 text-white">
        <Suspense fallback={null}>
          <SharedEnding />
        </Suspense>

        {/* 折り返しは <wbr> の位置だけで起こす */}
        <h1 className="break-keep text-[clamp(2.5rem,13vw,4.75rem)] font-black leading-tight">
          ブラック企業
          <wbr />
          からの<span className="text-amber-400">脱出</span>
        </h1>
        <p className="mt-4 break-keep text-xl font-bold md:text-2xl">
          逃げ切って
          <wbr />
          自由を手に入れろ！
        </p>
        <p className="mt-4 max-w-xl leading-relaxed text-gray-300">
          残業、無茶振り、パワハラ。あなたの選択で結末が変わるノベルゲームです。
        </p>

        <nav className="mt-6 flex sm:mt-10 max-w-xs flex-col gap-3">
          {canContinue ? (
            <>
              <Link href="/novel" className={PRIMARY}>
                つづきから
              </Link>
              <RestartButton className={SECONDARY} />
            </>
          ) : (
            <Link href={NEW_GAME_URL} onClick={resetProgress} className={PRIMARY}>
              ゲームスタート
            </Link>
          )}
          <Link href="/settings" className={SECONDARY}>
            設定
          </Link>
          <Link
            href="/omikuji"
            className="py-2 text-center font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200"
          >
            部長おみくじ
          </Link>
          {/* 開発環境のみ表示 */}
          {process.env.NODE_ENV === 'development' && (
            <Link
              href="/story-visualizer"
              className="py-2 text-center text-sm text-gray-300 underline underline-offset-4 hover:text-white"
            >
              ストーリーマップ (開発用)
            </Link>
          )}
        </nav>

        <p className="mt-6 text-sm text-gray-300">♫ 音が出ます。音量は設定で変えられます。</p>
      </div>
    </main>
  );
}
