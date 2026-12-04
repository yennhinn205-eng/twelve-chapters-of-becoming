export function figureTilt(x: number, y: number, width: number, height: number) {
  if (width <= 0 || height <= 0) return { rotateX: 0, rotateY: 0 };
  const normalizedX = Math.max(-1, Math.min(1, (x / width - 0.5) * 2));
  const normalizedY = Math.max(-1, Math.min(1, (y / height - 0.5) * 2));
  return { rotateX: -normalizedY * 5, rotateY: normalizedX * 5 };
}
