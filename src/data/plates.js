/** Resolves a plate id to its image files: `<id>-<width>.webp` in assets/projects. */
const files = import.meta.glob('../assets/projects/*.webp', { eager: true, import: 'default' })

export function plateSources(id) {
  const sizes = Object.entries(files)
    .map(([path, url]) => ({ url, match: path.match(/\/([^/]+)-(\d+)\.webp$/) }))
    .filter(({ match }) => match?.[1] === id)
    .map(({ url, match }) => ({ url, width: Number(match[2]) }))
    .sort((a, b) => b.width - a.width)
  return {
    src: sizes[0].url,
    srcSet: sizes.map(({ url, width }) => `${url} ${width}w`).join(', '),
  }
}
