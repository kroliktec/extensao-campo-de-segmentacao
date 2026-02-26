export const calculateLuminance = (hexColor: string): number => {
  const hex = hexColor.startsWith("#") ? hexColor.slice(1) : hexColor;
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const getContrastColor = (hexColor: string): string => {
  const luminance = calculateLuminance(hexColor);
  return luminance > 0.5 ? "#000000" : "#FFFFFF";
};
