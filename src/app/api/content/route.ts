import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/database';
import { contentSchema } from '@/lib/validations';

// GET /api/content - List content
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

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const language = searchParams.get('language') || 'FI';
    const status = searchParams.get('status');
    
    const where: Prisma.ContentWhereInput = {
      language: language.toUpperCase(),
    };
    
    if (type) {
      where.type = { name: type };
    }
    
    if (status) {
      where.status = status.toUpperCase();
    }
    
    const content = await prisma.content.findMany({
      where,
      include: {
        type: {
          select: {
            name: true,
            description: true,
          },
        },
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
    
    return NextResponse.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

// POST /api/content - Create content
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (
      !session?.user?.id ||
      (session.user.role !== 'ADMIN' && session.user.role !== 'EDITOR')
    ) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = contentSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: validation.error.issues },
        { status: 400 }
      );
    }
    
    const { title, slug, typeId, language, data, status } = validation.data;
    
    // Check if slug already exists for this language
    const existingContent = await prisma.content.findFirst({
      where: {
        slug,
        language: language.toUpperCase(),
      },
    });
    
    if (existingContent) {
      return NextResponse.json(
        { error: 'Content with this slug already exists' },
        { status: 400 }
      );
    }
    
    const content = await prisma.content.create({
      data: {
        title,
        slug,
        typeId,
        language: language.toUpperCase(),
        data: JSON.stringify(data),
        status: status.toUpperCase(),
        authorId: session.user.id,
        ...(status.toUpperCase() === 'PUBLISHED' && {
          publishedAt: new Date(),
        }),
      },
      include: {
        type: {
          select: {
            name: true,
            description: true,
          },
        },
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });
    
    return NextResponse.json(content, { status: 201 });
  } catch (error) {
    console.error('Error creating content:', error);
    return NextResponse.json(
      { error: 'Failed to create content' },
      { status: 500 }
    );
  }
}