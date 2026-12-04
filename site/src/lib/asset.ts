/** Prefix a public file path with the base path (set only for the GitHub Pages export). next/image does not add it itself. */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
