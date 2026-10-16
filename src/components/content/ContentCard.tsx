'use client';

import Link from 'next/link';
import { Language, ContentFields } from '@/types/database';
import { formatDate } from '@/lib/utils';
import { t } from '@/lib/i18n';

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

interface ContentCardProps {
  content: ContentData;
  language: Language;
}

export function ContentCard({ content, language }: ContentCardProps) {
  // Parse the JSON data
  let data: ContentFields;
  try {
    data = JSON.parse(content.data);
  } catch {
    data = { excerpt: content.data.substring(0, 150) + '...' };
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Featured Image */}
      {data.featuredImage && (
        <div className="h-48 w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- CMS image URLs can point at any host, so next/image remotePatterns cannot cover them */}
          <img
            src={data.featuredImage}
            alt={data.featuredImageAlt || content.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        {/* Content Type Badge */}
        <div className="mb-3">
          <span className="inline-block bg-brand-100 text-brand-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
            {content.type.name}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          <Link 
            href={`/${language.toLowerCase()}/${content.slug}`}
            className="hover:text-brand-600 transition-colors"
          >
            {content.title}
          </Link>
        </h3>

        {/* Excerpt */}
        {data.excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-3">
            {data.excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            {content.author.name}
          </div>
          
          {content.publishedAt && (
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              {formatDate(content.publishedAt, language)}
            </div>
          )}
        </div>

        {/* Read More Link */}
        <Link
          href={`/${language.toLowerCase()}/${content.slug}`}
          className="inline-flex items-center text-brand-600 hover:text-brand-700 font-medium transition-colors"
        >
          {content.type.name === 'service' 
            ? t('content.learn_more', language) || 'Learn More'
            : t('content.read_more', language) || 'Read More'
          }
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>

        {/* Service-specific features */}
        {content.type.name === 'service' && data.features && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              {t('service.key_features', language) || 'Key Features'}:
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {data.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center">
                  <svg className="w-3 h-3 text-brand-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feature.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}