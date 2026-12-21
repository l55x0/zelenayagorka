import { additionalServicesId, services } from "@/lib/data/services";
import { cottages } from "@/lib/data/cottages";

export function getInitialSelection(objectParam: string | undefined) {
  if (!objectParam) {
    return { objectIds: [], comment: "" };
  }

  if (objectParam === additionalServicesId) {
    return { objectIds: [additionalServicesId], comment: "" };
  }

  const cottage = cottages.find(
    (item) => item.isAvailableForBooking && (item.id === objectParam || item.slug === objectParam),
  );

  if (cottage) {
    return { objectIds: [cottage.id], comment: "" };
  }

  const service = services.find(
    (item) => item.isAvailableForBooking && (item.id === objectParam || item.slug === objectParam),
  );

  if (service) {
    return {
      objectIds: [additionalServicesId],
      comment: `Интересует услуга «${service.name}».`,
    };
  }

  return { objectIds: [], comment: "" };
}
