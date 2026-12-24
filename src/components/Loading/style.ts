import { createStyles } from 'antd-style';
import { adjustHue } from 'polished';

export const useStyles = createStyles(
  (
    { css, stylish, cx, token },
    { isPrimaryColor }: { isPrimaryColor?: boolean },
  ) => ({
    canvas: cx(
      isPrimaryColor &&
        css`
          background-image: linear-gradient(
            -45deg,
            ${token.colorPrimary},
            ${adjustHue(45, token.colorPrimary)},
            ${token.colorPrimary},
            ${adjustHue(-45, token.colorPrimary)}
          );
        `,
      css`
        pointer-events: none;

        position: absolute;
        z-index: 10;
        top: -250px;
        left: 50%;
        transform: translateX(-50%) scale(1.5);

        width: 75vw;
        height: 400px;

        opacity: 0.2;
        filter: blur(100px);
      `,
    ),
    container: cx(
      css`
        position: fixed;
        z-index: 9999;
        inset: 0;

        display: flex;
        align-items: center;
        justify-content: center;

        width: 100vw;
        height: 100vh;

        background: ${token.colorBgLayout};
      `,
    ),
    icon: css`
      color: ${token.colorPrimary};
    `,
    inner: css`
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: center;
      justify-content: center;

      width: min(50%, 580px);
    `,
  }),
);
