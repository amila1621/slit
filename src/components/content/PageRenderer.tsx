'use client';

import { Language, ContentFields } from '@/types/database';
import { formatDate } from '@/lib/utils';
import { sanitizeHtml } from '@/lib/sanitize';

interface ContentData {
  id: string;
  slug: string;
  title: string;
  data: string;
  language: string;
  status: string;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  type: {
    id: string;
    name: string;
    description: string | null;
  };
  author: {
    name: string;
  };
}

interface PageRendererProps {
  content: ContentData;
  data: ContentFields;
  language: Language;
}

export function PageRenderer({ content, data, language }: PageRendererProps) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {content.title}
        </h1>
        
        {data.excerpt && (
          <p className="text-xl text-gray-600 leading-relaxed">
            {data.excerpt}
          </p>
        )}
        
        {content.publishedAt && (
          <div className="mt-6 text-sm text-gray-500">
            Published on {formatDate(content.publishedAt, language)}
          </div>
        )}
      </header>

      {/* Hero Image */}
      {data.heroImage && (
        <div className="mb-12">
          {/* eslint-disable-next-line @next/next/no-img-element -- CMS image URLs can point at any host, so next/image remotePatterns cannot cover them */}
          <img
            src={data.heroImage}
            alt={data.heroImageAlt || content.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>
      )}

      {/* Content Body */}
      <div className="prose prose-lg max-w-none">
        {data.sections ? (
          // Render structured content with sections
          data.sections.map((section, index) => (
            <section key={index} className="mb-12">
              {section.heading && (
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  {section.heading}
                </h2>
              )}
              
              {section.content && (
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(section.content) }}
                />
              )}
              
              {section.image && (
                <div className="my-8">
                  {/* eslint-disable-next-line @next/next/no-img-element -- CMS image URLs can point at any host, so next/image remotePatterns cannot cover them */}
                  <img
                    src={section.image}
                    alt={section.imageAlt || section.heading || ''}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>
              )}
            </section>
          ))
        ) : (
          // Render simple content body
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(data.body || data.content || content.data)
            }}
          />
        )}
      </div>

      {/* Call to Action */}
      {data.cta && (
        <div className="mt-16 bg-brand-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-brand-900 mb-4">
            {data.cta.title}
          </h3>
          <p className="text-brand-800 mb-6">
            {data.cta.description}
          </p>
          <a
            href={data.cta.link}
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            {data.cta.buttonText}
          </a>
        </div>
      )}
    </div>
  );
}