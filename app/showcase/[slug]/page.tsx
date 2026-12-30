import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getShowcaseItem, showcaseItems } from '@/lib/showcase';
import ShowcaseViewer from '@/components/ShowcaseViewer';

export function generateStaticParams() {
  return showcaseItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getShowcaseItem(slug);

  if (!item) {
    return {
      title: 'Showcase | Ibrahim Meqbel',
    };
  }

  return {
    title: `${item.title.en} | Ibrahim Meqbel Showcase`,
    description: item.description.en,
  };
}

export default async function ShowcaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getShowcaseItem(slug);

  if (!item) {
    notFound();
  }

  return <ShowcaseViewer item={item} />;
}
