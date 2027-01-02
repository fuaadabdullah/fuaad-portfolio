/** True when an optional string has visible content. */
export function present(value: string | null | undefined): value is string {
  return value !== null && value !== undefined && value !== "";
}

/** True when an optional list has at least one item. */
export function presentList<T>(value: T[] | null | undefined): value is T[] {
  return Array.isArray(value) && value.length > 0;
}

/** True when an optional env var or CLI flag is set to a non-empty value. */
export function presentEnv(value: string | undefined): value is string {
  return value !== undefined && value !== "";
}
