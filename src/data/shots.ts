// Screenshots live in src/assets/work/<slug>-<n>.(jpg|png|webp). Drop a file there and it is picked up automatically.
// 1: main (hero + thumbnails) · 2: PC sub page · 3: PC detail page · 4: mobile
const files = import.meta.glob<string>('../assets/work/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

const bySlot = new Map<string, string>()
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/\/([^/]+-[1-4])\.\w+$/)
  if (m) bySlot.set(m[1], url)
}

export type ShotSlot = 1 | 2 | 3 | 4
export const shotUrl = (slug: string, n: ShotSlot) => bySlot.get(`${slug}-${n}`)
