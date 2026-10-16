import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/database';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { notifyNewSubmission } from '@/lib/notify';

const tourismConsultationSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  contactPerson: z.string().min(2, 'Contact person must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  primaryLocation: z.string().min(1, 'Primary location is required'),
  employees: z.string().optional(),
  tourismActivities: z.string().optional(),
  itChallenges: z.string().optional(),
  hearAboutUs: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    if (!checkRateLimit(ip, { limit: 5, windowMs: 60_000 })) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validatedData = tourismConsultationSchema.parse(body);
    const { source, ...data } = validatedData;

    const submission = await prisma.contactSubmission.create({
      data: {
        formType: 'tourism-it-support',
        data: JSON.stringify(data),
        ip,
        userAgent: request.headers.get('user-agent') || null,
        source: source || 'tourism-landing',
      },
    });

    await notifyNewSubmission({
      subject: `New tourism IT consultation: ${data.businessName}`,
      replyTo: data.email,
      fields: {
        Business: data.businessName,
        'Contact person': data.contactPerson,
        Email: data.email,
        Phone: data.phone,
        Location: data.primaryLocation,
        Employees: data.employees,
        'Tourism activities': data.tourismActivities,
        'IT challenges': data.itChallenges,
        'Heard about us': data.hearAboutUs,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Consultation request submitted successfully',
        id: submission.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Tourism consultation submission error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
