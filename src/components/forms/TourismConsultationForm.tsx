'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Language } from '@/types/database';

const tourismConsultationSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  contactPerson: z.string().min(2, 'Contact person must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  primaryLocation: z.string().min(1, 'Primary location is required'),
  employees: z.string().optional(),
  tourismActivities: z.string().optional(),
  itChallenges: z.string().optional(),
  hearAboutUs: z.string().optional(),
});

type TourismConsultationData = z.infer<typeof tourismConsultationSchema>;

interface TourismConsultationFormProps {
  language: Language;
  source?: string;
}

const inputClasses =
  'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-brand-700 text-sm mt-1">{message}</p>;
}

function SectionHeading({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="flex items-center justify-center w-8 h-8 bg-brand-100 rounded-lg text-brand-600 flex-shrink-0">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
    </div>
  );
}

export function TourismConsultationForm({ source }: TourismConsultationFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TourismConsultationData>({
    resolver: zodResolver(tourismConsultationSchema),
  });

  const onSubmit = async (formData: TourismConsultationData) => {
    try {
      setSubmitError(null);

      const response = await fetch('/api/tourism-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: source || 'tourism-landing' }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit consultation request');
      }

      setIsSubmitted(true);
      reset();
    } catch {
      setSubmitError('Something went wrong. Please try again or contact us directly.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 md:p-12 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-100 rounded-full mb-4">
          <svg className="w-7 h-7 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Request received!</h3>
        <p className="text-gray-600 mb-6">
          Thanks for reaching out. Our team will review your details and get back to you shortly.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-brand-600 hover:text-brand-700 font-medium text-sm"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="relative bg-gray-50 rounded-lg p-6 md:p-8">
      {isSubmitting && (
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
          <div className="flex flex-col items-center">
            <svg className="animate-spin h-8 w-8 text-brand-600 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-brand-600 font-medium">Sending...</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {submitError && (
          <div className="bg-brand-50 border border-brand-200 rounded-lg p-4 mb-6">
            <p className="text-brand-700 text-sm">{submitError}</p>
          </div>
        )}

        {/* Business Details */}
        <div className="mb-8">
          <SectionHeading
            title="Business Details"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01" />
              </svg>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Business Name *</label>
              <input type="text" className={inputClasses} {...register('businessName')} />
              <FieldError message={errors.businessName?.message} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Location *</label>
              <input type="text" className={inputClasses} {...register('primaryLocation')} />
              <FieldError message={errors.primaryLocation?.message} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Number of Employees</label>
              <select className={inputClasses} defaultValue="1-5" {...register('employees')}>
                <option>1-5</option>
                <option>6-15</option>
                <option>16-50</option>
                <option>51-100</option>
                <option>100+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Tourism Activities</label>
              <input
                type="text"
                placeholder="e.g., Hotel, Safari Company, Restaurant, Activity Provider"
                className={inputClasses}
                {...register('tourismActivities')}
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mb-8">
          <SectionHeading
            title="Contact Information"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person *</label>
              <input type="text" className={inputClasses} {...register('contactPerson')} />
              <FieldError message={errors.contactPerson?.message} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
              <input type="tel" className={inputClasses} {...register('phone')} />
              <FieldError message={errors.phone?.message} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
              <input type="email" className={inputClasses} {...register('email')} />
              <FieldError message={errors.email?.message} />
            </div>
          </div>
        </div>

        {/* Your Needs */}
        <div className="mb-8">
          <SectionHeading
            title="Your Needs"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-6l-4 4v-4z" />
              </svg>
            }
          />
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current IT Challenges</label>
              <textarea
                rows={4}
                placeholder="Describe your main technology challenges and needs"
                className={`${inputClasses} resize-none`}
                {...register('itChallenges')}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">How did you hear about us?</label>
              <select className={inputClasses} defaultValue="" {...register('hearAboutUs')}>
                <option value="">Select an option</option>
                <option value="google">Google Search</option>
                <option value="referral">Referral from another business</option>
                <option value="social">Social Media</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg"
        >
          {isSubmitting ? 'Sending...' : 'Request Tourism IT Consultation'}
        </button>

        <p className="text-center text-gray-600 text-sm mt-4">
          Prefer to talk directly? Call us or email us for immediate assistance
        </p>
      </form>
    </div>
  );
}
