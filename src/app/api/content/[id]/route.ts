import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/database';
import { contentSchema } from '@/lib/validations';

// GET /api/content/[id] - Get single content
export async function GET(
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

    const content = await prisma.content.findUnique({
      where: { id },
      include: {
        type: {
          select: {
            name: true,
            description: true,
            fields: true,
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
    
    if (!content) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }
    
    // Parse JSON data
    const parsedContent = {
      ...content,
      data: JSON.parse(content.data),
    };
    
    return NextResponse.json(parsedContent);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

// PUT /api/content/[id] - Update content
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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
    
    const { id } = await params;
    const body = await request.json();
    
    // Check if content exists
    const existingContent = await prisma.content.findUnique({
      where: { id },
    });
    
    if (!existingContent) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }
    
    const validation = contentSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: validation.error.issues },
        { status: 400 }
      );
    }
    
    const { title, slug, typeId, language, data, status } = validation.data;
    
    // Check if slug conflicts with other content (excluding current)
    const existingSlug = await prisma.content.findFirst({
      where: {
        slug,
        language: language.toUpperCase(),
        id: { not: id },
      },
    });
    
    if (existingSlug) {
      return NextResponse.json(
        { error: 'Content with this slug already exists' },
        { status: 400 }
      );
    }
    
    const updateData: Prisma.ContentUncheckedUpdateInput = {
      title,
      slug,
      typeId,
      language: language.toUpperCase(),
      data: JSON.stringify(data),
      status: status.toUpperCase(),
      updatedAt: new Date(),
    };
    
    // Set publishedAt when publishing
    if (status.toUpperCase() === 'PUBLISHED' && existingContent.status !== 'PUBLISHED') {
      updateData.publishedAt = new Date();
    }
    
    const content = await prisma.content.update({
      where: { id },
      data: updateData,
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
    
    return NextResponse.json(content);
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}

// DELETE /api/content/[id] - Delete content
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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
    
    const { id } = await params;
    
    // Check if content exists
    const existingContent = await prisma.content.findUnique({
      where: { id },
    });
    
    if (!existingContent) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }
    
    await prisma.content.delete({
      where: { id },
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting content:', error);
    return NextResponse.json(
      { error: 'Failed to delete content' },
      { status: 500 }
    );
  }
}