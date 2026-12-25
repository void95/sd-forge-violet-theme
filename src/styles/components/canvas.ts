import { Theme, css } from 'antd-style';

import { checkerboard } from './checkerboard';

/** Forge's image field (img2img, sketch, inpaint, ControlNet …), which comes light gray */
export default (token: Theme) => css`
  .forge-container {
    /* "plain" is Forge's own setting for a field without the checker pattern */
    .forge-image-container:not(.plain) {
      ${checkerboard(token)}
    }

    .forge-image-container {
      /* no border: it would shift the image against the mouse position */
      outline: 1px solid ${token.colorBorderSecondary};
      outline-offset: -1px;
      border-radius: ${token.borderRadius}px;
    }

    /* two arrows on top of each other: the thick white one is only an outline */
    .forge-upload-hint {
      width: 64px;
      height: 64px;
      stroke: ${token.colorPrimary};
      stroke-width: 1.5;

      &:first-child {
        display: none;
      }
    }

    &:hover .forge-upload-hint {
      stroke: ${token.colorPrimaryHover};
    }

    .forge-toolbar,
    .forge-toolbar-static {
      background: rgb(0 0 0 / 75%);
      border-bottom-right-radius: ${token.borderRadius}px;
      transition: none;

      .forge-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;

        min-width: 28px;
        height: 26px;

        color: #fff;

        background-color: rgb(255 255 255 / 12%);
        border-radius: ${token.borderRadiusSM}px;

        transition: none;

        /* Forge switches some buttons to inline-block */
        > svg {
          display: block;
          margin: auto;
        }

        &:hover {
          /* mixed with black: white icons stay readable on bright accent colors */
          background-color: color-mix(in srgb, ${token.colorPrimary} 55%, #000);
        }
      }
    }

    /* keeps a black brush color visible */
    .forge-toolbar-color {
      flex: none;
      width: 24px !important;
      min-width: 24px;
      height: 24px !important;
      border: 2px solid rgb(255 255 255 / 60%);
    }

    .forge-toolbar-box-b {
      margin-top: 4px;
    }

    .forge-toolbar-box-a {
      display: flex;
      gap: 4px;
      align-items: center;
    }
  }
`;
