import { type Theme } from 'antd-style';

/** Dark, neutral checkerboard behind images; only the symbols on it use the accent color.
    One conic gradient: squares built from 45deg triangles show bright seams.
    16px: stays on whole pixels at 125 %, 150 % and 175 % zoom. */
export const checkerboard = (token: Theme) => `
  background-color: ${token.colorBgContainer};
  background-image: repeating-conic-gradient(${token.colorFillTertiary} 0 25%, transparent 0 50%);
  background-position: 0 0;
  background-size: 16px 16px;
`;
