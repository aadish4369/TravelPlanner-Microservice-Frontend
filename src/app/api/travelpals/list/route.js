// Server-side API route for getting list of available travelers
import { travelPalsStore } from '@/lib/travelPalsStore';

export async function GET() {
  try {
    const travelers = travelPalsStore.getAll();
    return Response.json({
      success: true,
      travelers,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

