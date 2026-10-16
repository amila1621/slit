import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLanguageFromCode } from '@/lib/i18n';
import { prisma } from '@/lib/database';
import { ContentRenderer } from '@/components/content/ContentRenderer';
import { site } from '@/config/site';

interface PageProps {
  params: Promise<{
    lang: string;
    slug: string;
  }>;
}

async function getContent(slug: string, language: string) {
  const content = await prisma.content.findFirst({
    where: {
      slug,
      language,
      status: 'PUBLISHED',
    },
    include: {
      type: true,
      author: {
        select: {
          name: true,
        },
      },
    },
  });

  return content;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const language = getLanguageFromCode(lang);
  
  const content = await getContent(slug, language);
  
  if (!content) {
    return {
      title: 'Page Not Found',
    };
  }

  return {
    title: content.title,
    description: content.data ? JSON.parse(content.data).excerpt || content.title : content.title,
    // CMS content is authored per language, so there are no guaranteed translations to link.
    ...(site.url && { alternates: { canonical: `${site.url}/${language.toLowerCase()}/${slug}` } }),
    openGraph: {
      title: content.title,
      description: content.data ? JSON.parse(content.data).excerpt || content.title : content.title,
      type: 'article',
      publishedTime: content.publishedAt?.toISOString(),
      authors: [content.author.name],
    },
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const language = getLanguageFromCode(lang);

  const content = await getContent(slug, language);

  if (!content) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col">
      <ContentRenderer content={content} language={language} />
    </main>
  );
}