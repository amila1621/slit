'use client';

import { Language, ContentFields } from '@/types/database';
import { formatDate } from '@/lib/utils';
import { t } from '@/lib/i18n';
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

interface BlogRendererProps {
  content: ContentData;
  data: ContentFields;
  language: Language;
}

export function BlogRenderer({ content, data, language }: BlogRendererProps) {
  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <header className="mb-12">
        <div className="mb-4">
          <span className="inline-block bg-brand-100 text-brand-800 px-3 py-1 rounded-full text-sm font-medium">
            {data.category || 'Blog'}
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {content.title}
        </h1>
        
        {data.excerpt && (
          <p className="text-xl text-gray-600 leading-relaxed mb-6">
            {data.excerpt}
          </p>
        )}
        
        <div className="flex items-center text-gray-500 text-sm space-x-6">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            {t('blog.by', language) || 'By'} {content.author.name}
          </div>
          
          {content.publishedAt && (
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              {formatDate(content.publishedAt, language)}
            </div>
          )}
          
          {data.readTime && (
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              {data.readTime} {t('blog.min_read', language) || 'min read'}
            </div>
          )}
        </div>
      </header>

      {/* Featured Image */}
      {data.featuredImage && (
        <div className="mb-12">
          {/* eslint-disable-next-line @next/next/no-img-element -- CMS image URLs can point at any host, so next/image remotePatterns cannot cover them */}
          <img
            src={data.featuredImage}
            alt={data.featuredImageAlt || content.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
          {data.featuredImageCaption && (
            <p className="text-sm text-gray-600 mt-2 text-center italic">
              {data.featuredImageCaption}
            </p>
          )}
        </div>
      )}

      {/* Content Body */}
      <div className="prose prose-lg max-w-none mb-12">
        <div 
          dangerouslySetInnerHTML={{
            __html: sanitizeHtml(data.body || data.content || content.data)
          }}
        />
      </div>

      {/* Tags */}
      {data.tags && data.tags.length > 0 && (
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('blog.tags', language) || 'Tags'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.tags.map((tag: string, index: number) => (
              <span
                key={index}
                className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Share Buttons */}
      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {t('blog.share', language) || 'Share this article'}
        </h3>
        <div className="flex space-x-4">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(content.title)}&url=${encodeURIComponent(window.location.href)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
            Twitter
          </a>
          
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center px-4 py-2 bg-brand-700 text-white rounded-lg hover:bg-brand-800 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </article>
  );
}