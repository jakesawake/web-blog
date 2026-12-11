const PLACEHOLDER_IMAGE =
  "https://placehold.co/800?text=Image+Unavailable&font=poppins";

const READING_TIME_FALLBACK = "Reading time unavailable";

const TAGS_UNAVAILABLE_FALLBACK = "No tags";

const STORAGE_KEYS = {
  THEME: "theme", // keep in sync with index.html 'theme'
} as const;

export {
  PLACEHOLDER_IMAGE,
  STORAGE_KEYS,
  READING_TIME_FALLBACK,
  TAGS_UNAVAILABLE_FALLBACK,
};
