import TripDetailsForm from "./steps/TripDetailsForm";
import ItineraryForm from "./steps/ItineraryForm";
import ReviewForm from "./steps/ReviewForm";

/**
 * Status bar config for Create Trip flow.
 * Each entry defines one step: left bar label + right-side form component.
 */
export const tripStatusBar = [
  {
    id: "details",
    label: "Trip details",
    description: "Start by providing basic details of the trip",
    component: TripDetailsForm,
  },
  {
    id: "itinerary",
    label: "Itinerary",
    description: "Describe the day-to-day activity planning of your trip",
    component: ItineraryForm,
  },
  {
    id: "review",
    label: "Review",
    description: "Review all the details of your trip before proceeding",
    component: ReviewForm,
  },
];
