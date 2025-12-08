// Server-side API route for adding a travel pal
import { travelPalsStore } from '@/lib/travelPalsStore';

export async function POST(request) {
  try {
    const body = await request.json();
    const { travelerId } = body;

    if (!travelerId) {
      return Response.json(
        { success: false, message: 'Traveler ID is required' },
        { status: 400 }
      );
    }

    const travelPal = travelPalsStore.add(travelerId);

    return Response.json({
      success: true,
      message: 'Travel pal added successfully',
      travelPal,
    }, { status: 200 });
  } catch (error) {
    return Response.json(
      { 
        success: false, 
        message: error.message || 'Failed to add travel pal',
        error: error.message 
      },
      { status: 400 }
    );
  }
}

