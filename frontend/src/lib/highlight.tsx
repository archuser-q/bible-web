export const colors = {
  green: { bg: 'bg-green-200', dot: 'bg-green-500', label: 'Green' },
  blue: { bg: 'bg-sky-200', dot: 'bg-sky-500', label: 'Blue' },
  yellow: { bg: 'bg-yellow-200', dot: 'bg-yellow-400', label: 'Yellow' },
  red: { bg: 'bg-red-200', dot: 'bg-red-500', label: 'Red' },
}
export type Color = keyof typeof colors
export const colorKeys = Object.keys(colors) as Color[]