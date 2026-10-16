'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { site } from '@/config/site';
import { generateSlug } from '@/lib/utils';
import { contentSchema, type ContentFormData } from '@/lib/validations';

interface ContentEditorProps {
  contentType: string;
  mode: 'create' | 'edit';
  contentId?: string;
}

interface ContentType {
  id: string;
  name: string;
  description: string;
  fields: Record<string, unknown>;
}

async function fetchContentTypes(): Promise<ContentType[]> {
  const response = await fetch('/api/content-types');
  if (!response.ok) {
    throw new Error('Failed to fetch content types');
  }
  return response.json();
}

async function createContent(data: ContentFormData) {
  const response = await fetch('/api/content', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create content');
  }
  
  return response.json();
}

export function ContentEditor({ contentType, mode }: ContentEditorProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [isPreview, setIsPreview] = useState(false);
  
  const { data: contentTypes } = useQuery({
    queryKey: ['content-types'],
    queryFn: fetchContentTypes,
  });
  
  const currentContentType = contentTypes?.find(type => type.name === contentType);
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<z.input<typeof contentSchema>, unknown, ContentFormData>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      language: 'EN',
      status: 'DRAFT',
      data: '',
    }
  });
  
  const watchTitle = watch('title');
  
  // Auto-generate slug from title
  useEffect(() => {
    if (watchTitle && mode === 'create') {
      const slug = generateSlug(watchTitle);
      setValue('slug', slug);
    }
  }, [watchTitle, setValue, mode]);
  
  const createMutation = useMutation({
    mutationFn: createContent,
    onSuccess: () => {
      const redirectPath = contentType === 'service' ? '/admin/content/services' :
                          contentType === 'blog' ? '/admin/content/blog' :
                          '/admin/content/pages';
      router.push(redirectPath);
    },
    onError: (error: Error) => {
      alert(`Error: ${error.message}`);
    }
  });
  
  const onSubmit = async (data: ContentFormData) => {
    if (!currentContentType) {
      alert('Content type not found');
      return;
    }
    
    const submitData = {
      ...data,
      typeId: currentContentType.id,
      data: data.data, // For now, we'll use the raw text
    };
    
    createMutation.mutate(submitData);
  };
  
  const handleSignOut = () => {
    signOut({ callbackUrl: '/admin/kirjaudu' });
  };
  
  const getContentTypeTitle = (type: string) => {
    switch (type) {
      case 'page': return 'Page';
      case 'blog': return 'Blog Post';
      case 'service': return 'Service';
      default: return 'Content';
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/admin" className="text-2xl font-bold text-blue-600">
                {site.name}
              </Link>
              <span className="ml-4 text-gray-500">Admin Panel</span>
              <span className="ml-2 text-gray-300">/</span>
              <Link href={`/admin/content/${contentType === 'service' ? 'services' : 
                                            contentType === 'blog' ? 'blog' : 'pages'}`} 
                    className="ml-2 text-gray-600 hover:text-gray-900">
                {getContentTypeTitle(contentType)}s
              </Link>
              <span className="ml-2 text-gray-300">/</span>
              <span className="ml-2 text-gray-700">
                {mode === 'create' ? 'New' : 'Edit'}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Welcome, {session?.user?.name}
              </span>
              <button
                onClick={handleSignOut}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="bg-white rounded-lg shadow">
            {/* Form Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {mode === 'create' ? 'Create New' : 'Edit'} {getContentTypeTitle(contentType)}
                </h1>
                <p className="text-gray-600 mt-1">
                  {mode === 'create' ? 'Create a new' : 'Edit this'} {contentType} for your website
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setIsPreview(!isPreview)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  {isPreview ? 'Edit' : 'Preview'}
                </button>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium disabled:bg-blue-300"
                >
                  {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create' : 'Update'}
                </button>
              </div>
            </div>
            
            {/* Form Content */}
            <div className="p-6 space-y-6">
              {/* Basic Fields */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {/* Title */}
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <input
                      {...register('title')}
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter the title..."
                    />
                    {errors.title && (
                      <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
                    )}
                  </div>
                  
                  {/* Slug */}
                  <div>
                    <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-2">
                      URL Slug *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                        /en/
                      </span>
                      <input
                        {...register('slug')}
                        type="text"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="url-slug"
                      />
                    </div>
                    {errors.slug && (
                      <p className="text-red-600 text-sm mt-1">{errors.slug.message}</p>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                      Content *
                    </label>
                    <textarea
                      {...register('data')}
                      rows={12}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Write your content here..."
                    />
                    {errors.data && (
                      <p className="text-red-600 text-sm mt-1">{errors.data.message}</p>
                    )}
                  </div>
                </div>
                
                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Language */}
                  <div>
                    <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2">
                      Language
                    </label>
                    <select
                      {...register('language')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="EN">English</option>
                      <option value="FI">Finnish</option>
                      <option value="SV">Swedish</option>
                    </select>
                  </div>
                  
                  {/* Status */}
                  <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      {...register('status')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="PUBLISHED">Published</option>
                      <option value="ARCHIVED">Archived</option>
                    </select>
                  </div>
                  
                  {/* Content Type Info */}
                  {currentContentType && (
                    <div className="p-4 bg-gray-50 rounded-md">
                      <h3 className="text-sm font-medium text-gray-900 mb-2">Content Type</h3>
                      <p className="text-sm text-gray-600">
                        {currentContentType.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}