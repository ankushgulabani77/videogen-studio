// src/components/maps/GeoUtils.ts
export type LatLng = { lat: number; lng: number };

// Simple equirectangular projection (no deps)
export const projectEquirect = (pt: LatLng, width: number, height: number) => {
  const x = ((pt.lng + 180) / 360) * width;
  const y = ((90 - pt.lat) / 180) * height;
  return { x, y };
};

// Curved arc between two points using a quadratic Bezier; curvature = 0..1
export const arcPath = (
  from: LatLng,
  to: LatLng,
  width: number,
  height: number,
  curvature = 0.18
) => {
  const p1 = projectEquirect(from, width, height);
  const p2 = projectEquirect(to, width, height);
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;

  // normal vector for arc lift
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx = -dy / dist;
  const ny =  dx / dist;

  const cx = mx + nx * dist * curvature;
  const cy = my + ny * dist * curvature;

  return `M ${p1.x},${p1.y} Q ${cx},${cy} ${p2.x},${p2.y}`;
};
