'use client';

import { ContentEditor } from '@/components/admin/ContentEditor';

export default function NewServicePage() {
  return (
    <ContentEditor 
      contentType="service" 
      mode="create" 
    />
  );
}