// Server-side API route for removing a travel pal
import { travelPalsStore } from '@/lib/travelPalsStore';

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const travelerId = searchParams.get('id');

    if (!travelerId) {
      return Response.json(
        { success: false, message: 'Traveler ID is required' },
        { status: 400 }
      );
    }

    travelPalsStore.remove(travelerId);

    return Response.json({
      success: true,
      message: 'Travel pal removed successfully',
    }, { status: 200 });
  } catch (error) {
    return Response.json(
      { 
        success: false, 
        message: error.message || 'Failed to remove travel pal',
        error: error.message 
      },
      { status: 400 }
    );
  }
}

