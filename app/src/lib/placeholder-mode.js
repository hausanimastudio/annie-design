/**
 * Returns whether a restyle must use the saved local demo output.
 * An unset or malformed value stays safe and free; only the literal string
 * "false" permits the live generation route.
 */
export function placeholderEnabled(value) {
  return value !== "false";
}
