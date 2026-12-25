'use client';

import { useEffect } from 'react';
import { Background } from "@/components/Background";
import Scene from "@/components/Scene";
import { Bgm } from '@/components/Bgm';
import { GameLoading } from '@/components/GameLoading';
import { storyData } from "@/data/story";
import { endings } from '@/data/endings';
import { goBack, goToScene, NEW_GAME_URL, resetProgress, useProgress } from '@/lib/progress';
import { choicesFor, hintScenes, textFor } from '@/lib/storyChoices';
import { markEndingSeen } from '@/lib/seenEndings';
import { markHintSeen, useSeenHints } from '@/lib/seenHints';

export default function NovelPage() {
  const path = useProgress();
  const hints = useSeenHints();

  useEffect(() => {
    if (window.location.pathname + window.location.search !== NEW_GAME_URL) return;
    resetProgress();
    // 再読み込みでまた最初に戻らないよう、目印を外す
    window.history.replaceState(null, '', '/novel');
  }, []);

  const reached = path?.[path.length - 1];
  useEffect(() => {
    if (reached && Object.hasOwn(endings, reached)) markEndingSeen(reached);
  }, [reached]);

  useEffect(() => {
    if (path) markHintSeen(path);
  }, [path]);

  // 保存を読み終える前に最初のシーンを一瞬出さない
  if (!path) return <GameLoading />;

  const scene = path[path.length - 1];
  const current = storyData[scene];
  // ヒントの場面で失敗したら、その場面からやり直せる
  const canRetry = current.choices.length === 0 && hintScenes.includes(path[path.length - 2]);

  return (
    <main className="relative h-dvh overflow-hidden flex flex-col items-center justify-center">
      <Scene
        scene={scene}
        text={textFor(scene, path)}
        choices={choicesFor(scene, path, hints)}
        setScene={goToScene}
        onRestart={resetProgress}
        onBack={path.length > 1 ? goBack : undefined}
        onRetry={canRetry ? goBack : undefined}
      />
      {current.background && <Background src={current.background} />}
      {current.bgm && <Bgm src={current.bgm} />}
    </main>
  );
}
