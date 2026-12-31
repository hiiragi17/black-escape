import type { Metadata } from 'next';
import OmikujiPage from './OmikujiPage';
import { luckSlugs } from '@/data/omikuji';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://black-escape.vercel.app';
const title = '部長おみくじ | ブラック企業からの脱出';
const description = '部長が、今年の運勢を勝手に決めてくれます。';
type Props = { searchParams: Promise<{ luck?: string | string[] }> };

// シェアされた URL の ?luck= に合わせて、運勢の書かれた画像を出す
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { luck } = await searchParams;
  const slug = Object.values(luckSlugs).find((v) => v === luck);
  const image = slug ? `${baseUrl}/images/bg/omikuji/${slug}.jpg` : `${baseUrl}/images/bg/og-omikuji.jpg`;
  const url = slug ? `${baseUrl}/omikuji?luck=${slug}` : `${baseUrl}/omikuji`;

  return {
    title,
    description,
    openGraph: { title, description, url, images: [image], locale: 'ja_JP', type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [image], creator: '@hiiragi_en17' },
  };
}

export default function Page() {
  return <OmikujiPage />;
}
