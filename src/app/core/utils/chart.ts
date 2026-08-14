export interface ChartPoint {
  x: number;
  y: number;
  label: string;
  value: number;
}

export interface DonutSegment {
  label: string;
  count: number;
  color: string;
  dash: string;
  offset: number;
  delay: number;
}

export function chartPoints(
  series: { label: string; value: number }[],
  width = 640,
  height = 200,
): ChartPoint[] {
  const max = Math.max(...series.map((item) => item.value), 1);
  const padX = 18;
  const padY = 18;
  const span = Math.max(series.length - 1, 1);

  return series.map((item, index) => ({
    x: padX + (index * (width - padX * 2)) / span,
    y: padY + (1 - item.value / max) * (height - padY * 2),
    label: item.label,
    value: item.value,
  }));
}

export function smoothPath(points: { x: number; y: number }[]): string {
  if (!points.length) return '';
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[index === 0 ? index : index - 1];
    const current = points[index];
    const next = points[index + 1];
    const after = points[index + 2] ?? next;
    path += ` C ${current.x + (next.x - previous.x) / 6} ${current.y + (next.y - previous.y) / 6}, ${next.x - (after.x - current.x) / 6} ${next.y - (after.y - current.y) / 6}, ${next.x} ${next.y}`;
  }
  return path;
}

export function donutSegments(
  items: { label: string; count: number }[],
  colors: string[],
  radius = 54,
): DonutSegment[] {
  const total = items.reduce((sum, item) => sum + item.count, 0) || 1;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return items.map((item, index) => {
    const length = (item.count / total) * circumference;
    const segment: DonutSegment = {
      label: item.label,
      count: item.count,
      color: colors[index] ?? '#0d9488',
      dash: `${length} ${circumference}`,
      offset: -offset,
      delay: index * 120,
    };
    offset += length;
    return segment;
  });
}
