// Client hints only. The eventual upload handler must validate and re-encode decoded images.
export const imagePolicy = {
  maximumBytes: 5 * 1024 * 1024,
  maximumCount: 3,
  acceptedTypes: ["image/jpeg", "image/png", "image/webp"],
} as const;
