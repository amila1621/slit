'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Language } from '@/types/database';
import { t } from '@/lib/i18n';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  language: Language;
}

export function ContactForm({ language }: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitError(null);
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setIsSubmitted(true);
      reset();
    } catch {
      setSubmitError(t('contact.form.error', language));
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-100 rounded-full mb-4">
          <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {t('contact.form.success', language)}
        </h3>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-brand-600 hover:text-brand-700 text-sm"
        >
          {t('contact.form.send_another', language) || 'Send another message'}
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      {isSubmitting && (
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
          <div className="flex flex-col items-center">
            <svg className="animate-spin h-8 w-8 text-brand-800 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-brand-800 font-medium">{t('common.loading', language)}...</p>
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
        {submitError && (
          <div className="bg-brand-50 border border-brand-200 rounded-md p-4">
            <p className="text-brand-700 text-sm">{submitError}</p>
          </div>
        )}

      <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4">
        <div>
          <input
            {...register('name')}
            type="text"
            id="name"
            className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent text-brand-800 transition-all duration-300 hover:border-brand-400 transform hover:scale-[1.02] focus:scale-[1.02] hover:shadow-md focus:shadow-lg"
            placeholder={`${t('form.name', language)} *`}
          />
          {errors.name && (
            <p className="text-brand-700 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <input
            {...register('email')}
            type="email"
            id="email"
            className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent text-brand-800 transition-all duration-300 hover:border-brand-400 transform hover:scale-[1.02] focus:scale-[1.02] hover:shadow-md focus:shadow-lg"
            placeholder={`${t('form.email', language)} *`}
          />
          {errors.email && (
            <p className="text-brand-700 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4">
        <div>
          <input
            {...register('phone')}
            type="tel"
            id="phone"
            className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent text-brand-800 transition-all duration-300 hover:border-brand-400 transform hover:scale-[1.02] focus:scale-[1.02] hover:shadow-md focus:shadow-lg"
            placeholder={t('form.phone', language)}
          />
        </div>

        <div>
          <input
            {...register('company')}
            type="text"
            id="company"
            className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent text-brand-800 transition-all duration-300 hover:border-brand-400 transform hover:scale-[1.02] focus:scale-[1.02] hover:shadow-md focus:shadow-lg"
            placeholder={t('form.company', language)}
          />
        </div>
      </div>

      <div>
        <textarea
          {...register('message')}
          id="message"
          rows={6}
          className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent text-brand-800 transition-all duration-300 hover:border-brand-400 transform hover:scale-[1.02] focus:scale-[1.02] resize-none hover:shadow-md focus:shadow-lg"
          placeholder={`${t('form.message', language)} *`}
        />
        {errors.message && (
          <p className="text-brand-700 text-sm mt-1">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-800 hover:bg-brand-900 disabled:bg-brand-400 text-white font-medium py-3 px-6 rounded-md transition duration-200 flex items-center justify-center"
        style={{backgroundColor: isSubmitting ? undefined : '#0327CD'}}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {t('common.loading', language)}
          </>
        ) : (
          t('form.submit', language)
        )}
      </button>
    </form>
    </div>
  );
}