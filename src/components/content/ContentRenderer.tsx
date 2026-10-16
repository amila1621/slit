'use client';

import { Language, ContentFields } from '@/types/database';
import { PageRenderer } from './PageRenderer';
import { BlogRenderer } from './BlogRenderer';
import { ServiceRenderer } from './ServiceRenderer';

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

interface ContentRendererProps {
  content: ContentData;
  language: Language;
}

export function ContentRenderer({ content, language }: ContentRendererProps) {
  // Parse the JSON data
  let parsedData: ContentFields;
  try {
    parsedData = JSON.parse(content.data);
  } catch {
    // Fallback to treating data as plain text
    parsedData = { body: content.data };
  }

  // Render different components based on content type
  switch (content.type.name) {
    case 'page':
      return (
        <PageRenderer
          content={content}
          data={parsedData}
          language={language}
        />
      );
    
    case 'blog':
      return (
        <BlogRenderer
          content={content}
          data={parsedData}
          language={language}
        />
      );
    
    case 'service':
      return (
        <ServiceRenderer
          content={content}
          data={parsedData}
          language={language}
        />
      );
    
    default:
      return (
        <PageRenderer
          content={content}
          data={parsedData}
          language={language}
        />
      );
  }
}