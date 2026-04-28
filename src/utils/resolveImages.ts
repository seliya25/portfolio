// Utility to resolve image paths returned by the DAL to real static imports
export function resolveImage(path: string): string {
  if (!path) return path
  // if already an absolute URL or path, return as-is
  if (path.startsWith('/') || path.startsWith('http')) return path

  // load all images under assets (eager) and match by filename
  const imagesMap = import.meta.glob('/src/assets/**', { eager: true, import: 'default' }) as Record<string, string>

  const key = Object.keys(imagesMap).find((k) => k.endsWith(path) || k.endsWith('/' + path))
  return key ? imagesMap[key] : path
}

export function resolveImagePaths(paths: string[] = []): string[] {
  return paths.map((p) => resolveImage(p))
}
