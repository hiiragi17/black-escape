import type { Metadata } from 'next';
import OmikujiPage from './OmikujiPage';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://black-escape.vercel.app';
const title = '部長おみくじ | ブラック企業からの脱出';
const description = '部長が、今年の運勢を勝手に決めてくれます。';
const image = `${baseUrl}/images/bg/og-omikuji.jpg`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${baseUrl}/omikuji`, images: [image], locale: 'ja_JP', type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: [image], creator: '@hiiragi_en17' },
};

export default function Page() {
  return <OmikujiPage />;
}
