import { NextRequest, NextResponse } from 'next/server';
import { servicePackages, serviceCategories } from '@/data/servicePackages';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  try {
    if (category) {
      const filteredPackages = servicePackages.filter(pkg => pkg.category === category);
      return NextResponse.json({
        success: true,
        data: filteredPackages
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        categories: serviceCategories,
        packages: servicePackages
      }
    });
  } catch (error) {
    console.error('Error fetching service packages:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch service packages' },
      { status: 500 }
    );
  }
}