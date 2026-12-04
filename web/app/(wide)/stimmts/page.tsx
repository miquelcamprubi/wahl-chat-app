import StimmtsGame from '@/components/stimmts/stimmts-game';
import { requestOrigin } from '@/lib/request-origin';
import { berlinDate } from '@/lib/stimmts/berlin-time';
import { STIMMTS_FONT_CLASSES } from '@/lib/stimmts/fonts';
import { isPreviewEnabled } from '@/lib/stimmts/preview';
import { stimmtsShareMetadata } from '@/lib/stimmts/share-metadata';
import type { Metadata } from 'next';

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  return stimmtsShareMetadata(
    await searchParams,
    await requestOrigin(),
    berlinDate(new Date()),
  );
}

function StimmtsPage() {
  const previewEnabled = isPreviewEnabled({
    vercelEnv: process.env.VERCEL_ENV,
    nodeEnv: process.env.NODE_ENV,
    flag: process.env.NEXT_PUBLIC_STIMMTS_PREVIEW,
  });
  return (
    <div className={STIMMTS_FONT_CLASSES}>
      <StimmtsGame previewEnabled={previewEnabled} />
    </div>
  );
}

export default StimmtsPage;
