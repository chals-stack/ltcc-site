/** Prefer the 800px derivative when it exists for card and article photos. */
export function sizedImage(src: string): string {
  if (!src.endsWith(".webp") || /-\d+\.webp$/.test(src)) return src;
  return src.replace(/\.webp$/, "-800.webp");
}

export function imageStem(src: string): string {
  const file = src.split("/").pop() ?? src;
  return file.replace(/-(?:720|800|900)\.webp$/, "").replace(/\.webp$/, "");
}
