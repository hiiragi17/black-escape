// app/settings/page.tsx
'use client';
import Link from 'next/link';
import { useAudio } from '@/components/AudioComponents';
import { Background } from '@/components/Background';
import { TEXT_SPEEDS, setTextSpeed, useTextSpeed } from '@/lib/textSpeed';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300';
const HEADING = 'mb-4 border-b border-white/20 pb-2 text-xl font-bold';

function CreditLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline underline-offset-4 hover:text-amber-300 ${FOCUS}`}
    >
      {children}
    </a>
  );
}

export default function SettingsPage() {
  const { settings, setBgmEnabled, setBgmVolume } = useAudio();
  const textSpeed = useTextSpeed();
  const volumePercent = `${Math.round(settings.bgmVolume * 100)}%`;

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <Background src="/images/bg/night_office.jpg" />
      <div className="absolute inset-0 -z-10 bg-slate-950/85" />

      <div className="mx-auto w-full max-w-2xl px-6 pb-12 pt-4 text-white">
        <Link href="/" className={`inline-block py-3 text-gray-300 hover:text-white ${FOCUS}`}>
          ← トップページに戻る
        </Link>
        <h1 className="mb-8 mt-2 text-3xl font-black">設定</h1>

        <div className="space-y-10">
          <section>
            <h2 className={HEADING}>音楽</h2>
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
                  className={`h-6 w-6 rounded-full transition-transform ${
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
          </section>

          <fieldset>
            <legend className={`${HEADING} w-full`}>文字速度</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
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

          <section className="leading-relaxed text-gray-300">
            <h2 className={`${HEADING} text-white`}>クレジット</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt>開発</dt>
              <dd>hiiragi</dd>
              <dt>背景画像</dt>
              <dd>
                <CreditLink href="https://min-chi.material.jp/">みんちりえ様</CreditLink>
              </dd>
              <dt>音楽</dt>
              <dd>
                <CreditLink href="http://www.hmix.net/">フリー音楽素材 H/MIX GALLERY</CreditLink>
                <br />
                管理者：秋山裕和様
              </dd>
            </dl>
            <p className="mt-4 break-keep">
              素材を提供してくださった皆様、
              <wbr />
              遊んでくださった皆様に、
              <wbr />
              心から感謝いたします。
            </p>
            <p className="mt-6 text-sm text-gray-400">
              このゲームはフィクションです。
              <span className="inline-block">実在の人物・団体とは関係ありません。</span>
              <br />
              v1.0.0（2025年）
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
