'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef, useCallback } from 'react';
import { storyData } from '@/data/story';
import { GameMenu } from '@/components/GameMenu';
import { XShareButton } from '@/components/XShareButton';
import { TEXT_SPEEDS, useTextSpeed } from '@/lib/textSpeed';

interface SceneProps {
  scene: string;
  setScene: (scene: string) => void;
  /** 1つ前の選択に戻る。戻れないときは渡さない */
  onBack?: () => void;
  /** 文字送りをせず、全文と選択肢をすぐに出す */
  skipTyping?: boolean;
}

export default function Scene({ scene, setScene, onBack, skipTyping = false }: SceneProps) {
  // 選択肢を出してよいシーン。シーンが変わった瞬間に次の選択肢が先に見える（連打で飛ばせる）のを防ぐ
  const [choicesReadyFor, setChoicesReadyFor] = useState<string | null>(null);
  const showChoices = choicesReadyFor === scene;
  const [textDisplayed, setTextDisplayed] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // 本文と選択肢をまとめてスクロールする領域
  const scrollerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // 末尾への自動スクロールを続けるか（読み返しのため上へ戻したら止める）
  const followRef = useRef(true);
  const lastScrollTopRef = useRef(0);
  // 文字送りを飛ばした位置。まだ読んでいない行を通り過ぎないよう、自動スクロールはここで止める
  const unreadTopRef = useRef<number | null>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const finishTypingRef = useRef<(() => void) | null>(null);
  const [hasMoreAbove, setHasMoreAbove] = useState(false);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);
  
  // パーティクルエフェクト用の固定位置を生成
  const [particles, setParticles] = useState<Array<{
    left: string;
    top: string;
    delay: string;
    duration: string;
  }>>([]);

  // パーティクル初期化（クライアントサイドのみ）
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          delay: `${Math.random() * 5}s`,
          duration: `${3 + Math.random() * 2}s`
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);
  
  const current = storyData[scene];
  const textSpeed = useTextSpeed();
  const router = useRouter();

  // エンディング判定
  const isEnding = current.choices.length === 0;
  
  // エンディングIDの取得（新しい構造）
  const getEndingId = (): string | null => {
    if (!isEnding) return null;
    
    // シーン名がそのままエンディングIDになる
    return String(scene);
  };

  const endingId = getEndingId();

  // タイピングアニメーション
  useEffect(() => {
    // シーンが変わるたびにタイピング表示を先頭からやり直す
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTextDisplayed('');
    setChoicesReadyFor(null);
    setIsTyping(true);
    followRef.current = true;
    lastScrollTopRef.current = 0;
    unreadTopRef.current = null;
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;

    // E2Eテスト環境では、速度を変えていない限り高速化（1ms間隔、遅延100ms）
    const isE2ETest = process.env.NEXT_PUBLIC_E2E_TEST === 'true' && textSpeed === 'normal';
    const typingInterval = isE2ETest ? 1 : TEXT_SPEEDS.find((s) => s.id === textSpeed)!.interval;
    const choicesDelay = isE2ETest ? 100 : 800;
    // 飛ばす操作の連打が、直後に出る選択肢に当たらない長さにする
    const choicesDelayAfterSkip = 400;

    let index = 0;
    let typingTimer: ReturnType<typeof setInterval> | undefined;
    let choicesTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = (delay: number) => {
      clearInterval(typingTimer);
      finishTypingRef.current = null;
      setTextDisplayed(current.text);
      setIsTyping(false);
      choicesTimer = setTimeout(() => setChoicesReadyFor(scene), delay);
    };

    if (skipTyping) {
      finish(choicesDelayAfterSkip);
    } else if (typingInterval === 0) {
      unreadTopRef.current = 0;
      finish(choicesDelayAfterSkip);
    } else {
      finishTypingRef.current = () => {
        const el = scrollerRef.current;
        const cursor = cursorRef.current;
        unreadTopRef.current =
          el && cursor
            ? // 上端のぼかしにかからないよう、1行分の余白を残す
              Math.max(0, el.scrollTop + cursor.getBoundingClientRect().top - el.getBoundingClientRect().top - 40)
            : 0;
        finish(choicesDelayAfterSkip);
      };
      typingTimer = setInterval(() => {
        index++;
        if (index <= current.text.length) {
          setTextDisplayed(current.text.slice(0, index));
        } else {
          finish(choicesDelay);
        }
      }, typingInterval);
    }

    return () => {
      clearInterval(typingTimer);
      clearTimeout(choicesTimer);
      finishTypingRef.current = null;
    };
  }, [scene, current.text, textSpeed, skipTyping]);

  const updateScrollHints = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setHasMoreAbove(el.scrollTop > 8);
    setHasMoreBelow(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
  }, []);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    if (el.scrollHeight - el.clientHeight - el.scrollTop <= 8) {
      followRef.current = true;
      // 自分で最後まで進めたら読み終えたとみなす（自動スクロールで着いたときは除く）
      if (el.scrollTop > lastScrollTopRef.current) unreadTopRef.current = null;
    } else if (el.scrollTop < lastScrollTopRef.current) {
      followRef.current = false;
    }
    lastScrollTopRef.current = el.scrollTop;
    updateScrollHints();
  };

  // 続きを1画面分だけ進める（前の2行ほどを残す）
  const scrollToNext = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTop += Math.max(el.clientHeight - 80, 80);
  }, []);

  // 文字送り中なら全文を表示し、表示済みなら続きへ進める
  const advance = useCallback(() => {
    if (finishTypingRef.current) finishTypingRef.current();
    else scrollToNext();
  }, [scrollToNext]);

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a, dialog')) return;
    // 本文を選択してコピーする操作は邪魔しない
    if (window.getSelection()?.toString()) return;
    advance();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key !== 'Enter' && e.key !== ' ') || e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.target as HTMLElement).closest('button, a, input, select, textarea, dialog')) return;
      e.preventDefault();
      advance();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [advance]);

  // 文字送り・選択肢の表示・画面回転で高さが変わったら、末尾が見えるように追従する
  useEffect(() => {
    const el = scrollerRef.current;
    const content = contentRef.current;
    if (!el || !content) return;

    const observer = new ResizeObserver(() => {
      if (followRef.current) {
        const end = el.scrollHeight - el.clientHeight;
        const target = Math.min(end, unreadTopRef.current ?? end);
        if (target > el.scrollTop) el.scrollTop = target;
        // このスクロールを利用者の操作と区別するため、先に記録しておく
        lastScrollTopRef.current = el.scrollTop;
      }
      updateScrollHints();
    });
    observer.observe(el);
    observer.observe(content);
    return () => observer.disconnect();
  }, [updateScrollHints]);

  return (
    <div className="relative w-full h-dvh flex flex-col overflow-hidden">
      {/* 背景エフェクト */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-purple-900/10" />
      
      {/* パーティクルエフェクト */}
      <div className="absolute inset-0">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration
            }}
          />
        ))}
      </div>
      
      {/* メインコンテンツエリア */}
      <div className="flex-1 min-h-0 flex items-end justify-center py-4 sm:py-8 px-4 relative z-10">
        {/* テキストボックス */}
        <div className="w-full max-w-5xl h-full max-h-[48rem]">
          <div className="relative h-full">
            {/* メインテキストボックス */}
            <div className="bg-gradient-to-br from-black/90 via-gray-900/85 to-black/90 border-2 border-gray-300/40 rounded-2xl p-5 sm:p-8 shadow-2xl backdrop-blur-md h-full flex flex-col" onClick={handleCardClick}>
              {/* ヘッダー装飾 */}
              <div className="flex items-center justify-between h-7 mb-3 sm:mb-5 shrink-0">
                {onBack && !isEnding ? (
                  <button
                    type="button"
                    onClick={onBack}
                    aria-label="1つ前に戻る"
                    className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium text-gray-200 hover:bg-white/10"
                  >
                    ↩ <span className="max-[359px]:hidden">1つ前に</span>戻る
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-100" />
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-200" />
                  </div>
                )}
                <div className="flex gap-2">
                  {isTyping && (
                    <button
                      type="button"
                      onClick={advance}
                      className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium text-gray-200 hover:bg-white/10"
                    >
                      全文を表示 ▶▶
                    </button>
                  )}
                  <GameMenu />
                </div>
              </div>
              
              <div className="relative flex-1 min-h-0">
                <div
                  ref={scrollerRef}
                  onScroll={handleScroll}
                  data-testid="scene-scroller"
                  className="h-full overflow-y-auto overflow-x-hidden"
                  style={
                    // 上に続きがあるときは上端をぼかして知らせる
                    hasMoreAbove
                      ? { maskImage: 'linear-gradient(to bottom, transparent, black 2rem)' }
                      : undefined
                  }
                >
                  <div ref={contentRef} className="min-h-full flex flex-col px-2 pb-2">
                    {/* テキスト表示エリア */}
                    <div>
                      <p className="whitespace-pre-line text-white text-xl md:text-2xl leading-relaxed font-medium tracking-wide">
                        {textDisplayed}
                        {isTyping && (
                          <span ref={cursorRef} className="inline-block w-3 h-7 bg-white ml-2 animate-pulse" />
                        )}
                      </p>
                    </div>

                    {/* 選択肢エリア */}
                    <div className="mt-auto pt-8">
                      {showChoices && (
                        <>
                          {current.choices.length > 0 ? (
                            <div className="space-y-4 animate-in fade-in duration-700">
                              <div className="text-gray-300 text-sm mb-4 font-medium">▼ 選択してください</div>
                              {current.choices.map((choice, index) => (
                                <button
                                  key={index}
                                  className="group block w-full text-left p-5 bg-gradient-to-r from-blue-600/70 to-purple-600/70 hover:from-blue-500/80 hover:to-purple-500/80 text-white text-lg font-semibold rounded-xl shadow-xl transform hover:scale-[1.02] transition-all duration-300 border border-white/20 hover:border-white/50 hover:shadow-blue-500/20"
                                  onClick={() => setScene(choice.next)}
                                  style={{ animationDelay: `${index * 100}ms` }}
                                >
                                  <div className="flex items-center">
                                    <span className="text-blue-200 mr-4 text-xl group-hover:text-white transition-colors duration-300">
                                      {String.fromCharCode(65 + index)}.
                                    </span>
                                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                                      {choice.text}
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          ) : (
                            /* エンディング時のボタン */
                            <div className="flex flex-col items-center justify-center gap-4 animate-in fade-in duration-700">
                              {/* X共有ボタン（エンディング時のみ） */}
                              {endingId && (
                                <XShareButton
                                  endingId={endingId}
                                />
                              )}

                              {onBack && (
                                <button
                                  type="button"
                                  onClick={onBack}
                                  className="w-full max-w-80 rounded-xl border-2 border-white/40 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
                                >
                                  ↩ 1つ前の選択に戻る
                                </button>
                              )}

                              {/* タイトルに戻るボタン */}
                              <button
                                className="flex items-center justify-center gap-2 w-full max-w-80 py-5 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white text-xl font-bold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-gray-500/50 hover:border-gray-400/70 whitespace-nowrap"
                                onClick={() => router.push('/')}
                              >
                                <span className="text-2xl">🏢</span>
                                <span>タイトルに戻る</span>
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 下に続きがあるときの目印 */}
                {hasMoreBelow && (
                  <button
                    type="button"
                    onClick={scrollToNext}
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/40 bg-black/90 px-4 py-2 text-sm font-semibold text-white shadow-lg"
                  >
                    ▼ 続きを見る
                  </button>
                )}
              </div>
            </div>

            {/* 装飾的な影 */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl -z-10" />
          </div>
        </div>
      </div>

      {/* コーナー装飾 */}
      <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-white/20 rounded-tl-lg" />
      <div className="absolute top-0 right-0 w-20 h-20 border-r-2 border-t-2 border-white/20 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 w-20 h-20 border-l-2 border-b-2 border-white/20 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-white/20 rounded-br-lg" />
    </div>
  );
}