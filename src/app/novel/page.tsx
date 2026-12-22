'use client';

import { useState } from 'react';
import { Background } from "@/components/Background";
import Scene from "@/components/Scene";
import { Bgm } from '@/components/Bgm';
import { storyData } from "@/data/story";
import { goBack, goToScene, useProgress } from '@/lib/progress';

export default function NovelPage() {
  const path = useProgress();
  // 「1つ前の選択に戻る」で戻ってきたシーン。もう読んだ本文なので、文字送りをしない
  const [returnedTo, setReturnedTo] = useState<string | null>(null);

  // 保存を読み終える前に最初のシーンを一瞬出さない
  if (!path) return <main className="h-dvh bg-slate-950" />;

  const scene = path[path.length - 1];
  const current = storyData[scene];
  const handleBack = () => {
    setReturnedTo(path[path.length - 2]);
    goBack();
  };

  return (
    <main className="relative h-dvh overflow-hidden flex flex-col items-center justify-center">
      <Scene
        scene={scene}
        setScene={goToScene}
        onBack={path.length > 1 ? handleBack : undefined}
        skipTyping={returnedTo === scene}
      />
      {current.background && <Background src={current.background} />}
      {current.bgm && <Bgm src={current.bgm} />}
    </main>
  );
}
