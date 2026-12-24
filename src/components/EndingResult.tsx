import Link from 'next/link';
import { ReplayFromChoice } from '@/components/ReplayFromChoice';
import { XShareButton } from '@/components/XShareButton';
import { endings } from '@/data/endings';
import { useSeenEndings } from '@/lib/seenEndings';

const SECONDARY =
  'block w-full rounded-lg border border-white/40 px-1 py-3 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';

interface EndingResultProps {
  endingId: string;
  onRestart: () => void;
  onBack?: () => void;
}

/** エンディングの名前と達成数、次の行動 */
export function EndingResult({ endingId, onRestart, onBack }: EndingResultProps) {
  const { type, name } = endings[endingId];
  const isGood = type === 'good';
  const seenCount = useSeenEndings().length;

  return (
    <div className="animate-in fade-in duration-700">
      <div className={`border-y py-3 text-center ${isGood ? 'border-amber-300/60' : 'border-white/30'}`}>
        <h2>
          <span className={`block text-sm font-bold ${isGood ? 'text-amber-300' : 'text-red-300'}`}>
            {isGood ? 'グッドエンド' : 'バッドエンド'}
          </span>
          <span className="mt-1 block text-2xl font-black text-balance text-white md:text-3xl">{name}</span>
        </h2>
        <div className="mt-2 text-sm text-gray-300">
          見つけたエンディング：{seenCount}種類
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-80 space-y-3 text-center font-semibold text-white">
        <button
          type="button"
          onClick={onRestart}
          className="w-full rounded-lg bg-amber-400 px-6 py-3 text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
        >
          もう一度最初から
        </button>
        {onBack && (
          <button type="button" onClick={onBack} className={SECONDARY}>
            ↩ 1つ前の選択に戻る
          </button>
        )}
        {onBack && <ReplayFromChoice className={SECONDARY} />}
        <div className="grid grid-cols-2 gap-3 whitespace-nowrap max-[359px]:text-[13px]">
          <XShareButton endingId={endingId} className={`${SECONDARY} flex items-center justify-center gap-2`} />
          <Link href="/" className={SECONDARY}>
            タイトルに戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
