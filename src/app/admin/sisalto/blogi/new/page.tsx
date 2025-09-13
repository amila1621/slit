'use client';

import { ContentEditor } from '@/components/admin/ContentEditor';

export default function NewBlogPage() {
  return (
    <ContentEditor 
      contentType="blog" 
      mode="create" 
    />
  );
}