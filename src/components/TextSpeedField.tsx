import { TEXT_SPEEDS, setTextSpeed, useTextSpeed } from '@/lib/textSpeed';

/** 文字速度を選ぶ欄。設定画面とゲーム中のメニューで使う */
export function TextSpeedField({ legendClassName }: { legendClassName: string }) {
  const textSpeed = useTextSpeed();

  return (
    <fieldset>
      <legend className={legendClassName}>文字速度</legend>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-2">
        {TEXT_SPEEDS.map(({ id, label }) => (
          <label
            key={id}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/30 px-3 py-3 has-checked:border-amber-400 has-checked:bg-amber-400/15 has-focus-visible:outline-2 has-focus-visible:outline-amber-300"
          >
            <input
              type="radio"
              name="textSpeed"
              value={id}
              checked={textSpeed === id}
              onChange={() => setTextSpeed(id)}
              className="accent-amber-400"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
