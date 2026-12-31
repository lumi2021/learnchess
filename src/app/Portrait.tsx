import type { Portrait as Sheet } from '../layers/types';

/* um quadro da spritesheet */
export function Portrait({ sheet, face, size }: { sheet: Sheet; face: string; size: number }) {
  const rows = Math.floor(Math.max(...Object.values(sheet.faces)) / sheet.columns) + 1;
  const index = sheet.faces[face] ?? sheet.faces.neutral;
  const column = index % sheet.columns, row = Math.floor(index / sheet.columns);
  return (
    <div className="portrait" style={{
      width: size, height: size, backgroundImage: `url(${import.meta.env.BASE_URL}${sheet.sheet})`,
      backgroundSize: `${sheet.columns * 100}% ${rows * 100}%`,
      backgroundPosition: `${(column / (sheet.columns - 1)) * 100}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
    }} />
  );
}
