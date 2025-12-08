// Server-side API route for getting user's travel pals
import { travelPalsStore } from '@/lib/travelPalsStore';

export async function GET() {
  try {
    const myPals = travelPalsStore.get();
    return Response.json({
      success: true,
      travelPals: myPals,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

