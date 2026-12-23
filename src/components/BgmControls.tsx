import { useAudio } from '@/components/AudioComponents';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300';

/** BGM のオン・オフと音量。設定画面とゲーム中のメニューで使う */
export function BgmControls() {
  const { settings, setBgmEnabled, setBgmVolume } = useAudio();
  const volumePercent = `${Math.round(settings.bgmVolume * 100)}%`;

  return (
    <>
      <button
        type="button"
        role="switch"
        aria-checked={settings.bgmEnabled}
        onClick={() => setBgmEnabled(!settings.bgmEnabled)}
        className={`flex w-full cursor-pointer items-center justify-between py-2 font-semibold ${FOCUS}`}
      >
        BGM
        <span
          className={`inline-flex h-8 w-14 items-center rounded-full border transition-colors ${
            settings.bgmEnabled ? 'border-amber-400 bg-amber-400' : 'border-white/50 bg-transparent'
          }`}
        >
          <span
            className={`h-6 w-6 rounded-full transition-transform motion-reduce:transition-none ${
              settings.bgmEnabled ? 'translate-x-7 bg-slate-950' : 'translate-x-1 bg-white/70'
            }`}
          />
        </span>
      </button>

      {/* BGM がオフの間は動かせないことが見て分かるよう、薄くする */}
      <div className={`mt-3 transition-opacity ${settings.bgmEnabled ? '' : 'opacity-40'}`}>
        <div className="flex items-center justify-between">
          <label htmlFor="bgm-volume" className="font-semibold">
            BGMの音量
          </label>
          <span className="tabular-nums">{volumePercent}</span>
        </div>
        <input
          id="bgm-volume"
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={settings.bgmVolume}
          aria-valuetext={volumePercent}
          onChange={(e) => setBgmVolume(parseFloat(e.target.value))}
          disabled={!settings.bgmEnabled}
          className={`h-11 w-full cursor-pointer accent-amber-400 disabled:cursor-not-allowed ${FOCUS}`}
        />
      </div>
    </>
  );
}
