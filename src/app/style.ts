import { createStyles } from 'antd-style';
import { adjustHue } from 'polished';

export const useStyles = createStyles(
  (
    { cx, css, stylish, token, isDarkMode },
    { headerHeight, isPrimaryColor }: { headerHeight: number; isPrimaryColor: boolean },
  ) => ({
    backgroundLite: css`
      pointer-events: none;

      position: absolute !important;
      top: -400px;
      left: 0;

      width: 100vw;
      height: 100%;

      /* Forge Neo port: no tinted glow in dark mode, the background stays pure black */
      opacity: ${isDarkMode ? 0 : isPrimaryColor ? 0.05 : 0};
      background: radial-gradient(
        circle 600px at calc(100% - 300px) 300px,
        ${token.colorPrimary},
        transparent
      );
    `,
    panel: css`
      .draggable-panel {
        border-style: dashed;
      }
    `,
    quicksettings: css`
      #quicksettings {
        align-items: start;
        padding: 16px !important;
      }
    `,
    sidebar: css`
      height: calc(100vh - ${headerHeight}px);
    `,
    /* middle column: panels docked top/bottom, content in between */
    center: css`
      display: flex;
      flex: 1;
      flex-direction: column;
      min-width: 0;
    `,
    centerRow: css`
      display: flex;
      flex: 1;
      min-width: 0;
    `,
    /* quick settings docked at the top: below the sticky header (z-index 999), above the docked
       panels so the dropdown lists stay on top; scroll away with the page */
    belowHeader: css`
      position: relative;
      z-index: 100;
      width: 100%;
      background: ${token.colorBgLayout};
      border-bottom: 1px solid ${token.colorBorderSecondary};
    `,
    /* docked panels stay visible while the page scrolls */
    dockTop: css`
      position: sticky;
      z-index: 50;
      top: ${headerHeight}px;
      width: 100%;
      background: ${token.colorBgLayout};
    `,
    dockBottom: css`
      position: sticky;
      z-index: 50;
      bottom: 0;
      width: 100%;
      background: ${token.colorBgLayout};
    `,
  }),
);
