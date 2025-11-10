// lib/utils/gradientUtils.ts
export function calculateGradientPosition(
  mouseX: number,
  mouseY: number,
  element: HTMLElement | null
): string {
  if (!element) return "50% 50%";

  const rect = element.getBoundingClientRect();

  // Calcular la posición relativa del mouse dentro del elemento
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  return `${relativeX}% ${relativeY}%`;
}
