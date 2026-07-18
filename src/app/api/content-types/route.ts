import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/database';

// GET /api/content-types - List all content types
export async function GET(request: NextRequest) {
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

    const contentTypes = await prisma.contentType.findMany({
      orderBy: {
        name: 'asc',
      },
    });
    
    // Parse JSON fields
    const parsedContentTypes = contentTypes.map(type => ({
      ...type,
      fields: JSON.parse(type.fields),
    }));
    
    return NextResponse.json(parsedContentTypes);
  } catch (error) {
    console.error('Error fetching content types:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content types' },
      { status: 500 }
    );
  }
}