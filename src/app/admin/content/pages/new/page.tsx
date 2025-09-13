'use client';

import { ContentEditor } from '@/components/admin/ContentEditor';

export default function NewPagePage() {
  return (
    <ContentEditor 
      contentType="page" 
      mode="create" 
    />
  );
}