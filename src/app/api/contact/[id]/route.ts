import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/database';

const CONTACT_STATUSES = ['NEW', 'READ', 'REPLIED', 'CLOSED'] as const;

// PATCH /api/contact/[id] - Update contact submission status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (
      !session?.user ||
      (session.user.role !== 'ADMIN' && session.user.role !== 'EDITOR')
    ) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (typeof status !== 'string' || !CONTACT_STATUSES.includes(status as typeof CONTACT_STATUSES[number])) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${CONTACT_STATUSES.join(', ')}` },
        { status: 400 }
      );
    }

    const existingContact = await prisma.contact.findUnique({
      where: { id },
    });

    if (!existingContact) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      );
    }

    const contact = await prisma.contact.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(contact);
  } catch (error) {
    console.error('Error updating contact:', error);
    return NextResponse.json(
      { error: 'Failed to update contact' },
      { status: 500 }
    );
  }
}
