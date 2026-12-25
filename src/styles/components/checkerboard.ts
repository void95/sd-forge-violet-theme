import { type Theme } from 'antd-style';

/** Violet tint of the theme's primary color */
export const tint = (token: Theme, percent: number) =>
  `color-mix(in srgb, ${token.colorPrimary} ${percent}%, transparent)`;

/** Checkerboard behind images: the page background with faint violet squares */
export const checkerboard = (token: Theme) => {
  const square = tint(token, 13);
  const layer = `linear-gradient(45deg, ${square} 25%, transparent 25%, transparent 75%, ${square} 75%)`;
  return `
    background-color: ${token.colorBgContainer};
    background-image: ${layer}, ${layer};
    background-position: 0 0, 10px 10px;
    background-size: 20px 20px;
  `;
};
