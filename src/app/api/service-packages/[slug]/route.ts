import { NextRequest, NextResponse } from 'next/server';
import { getServicePackageBySlug } from '@/data/servicePackages';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;

  try {
    const servicePackage = getServicePackageBySlug(slug);
    
    if (!servicePackage) {
      return NextResponse.json(
        { success: false, error: 'Service package not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: servicePackage
    });
  } catch (error) {
    console.error('Error fetching service package:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch service package' },
      { status: 500 }
    );
  }
}