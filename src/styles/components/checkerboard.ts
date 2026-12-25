import { type Theme } from 'antd-style';

/** Dark, neutral checkerboard behind images; only the symbols on it use the accent color */
export const checkerboard = (token: Theme) => {
  const square = token.colorFillTertiary;
  const layer = `linear-gradient(45deg, ${square} 25%, transparent 25%, transparent 75%, ${square} 75%)`;
  return `
    background-color: ${token.colorBgContainer};
    background-image: ${layer}, ${layer};
    background-position: 0 0, 10px 10px;
    background-size: 20px 20px;
  `;
};
