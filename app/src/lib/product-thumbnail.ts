/** Returns only a search-result thumbnail; vendor favicons are not product photos. */
export function productThumbnailUrl(thumbnail: unknown): string {
  return typeof thumbnail === "string" && thumbnail.trim() ? thumbnail : "";
}
