import { Theme, css } from 'antd-style';

import { checkerboard } from './checkerboard';

export default (token: Theme) => {
  const galleryBackground = css`
    ${checkerboard(token)}
    border: 1px solid ${token.colorBorderSecondary} !important;
    border-radius: ${token.borderRadius}px !important;
  `;
  return css`
    .livePreview,
    .gradio-gallery,
    .gradio-image,
    .gradio-video,
    .gradio-file {
      ${galleryBackground}
    }

    div.block {
      &.livePreview,
      &.gradio-gallery,
      &.gradio-image,
      &.gradio-video,
      &.gradio-file {
        ${galleryBackground}
      }
    }

    /* symbols of empty image fields */
    .gradio-gallery > .empty svg,
    .gradio-image .empty svg,
    .gradio-image .icon-wrap svg,
    .gradio-video .icon-wrap svg,
    .gradio-file .icon-wrap svg {
      color: ${token.colorPrimary};
    }

    .gradio-gallery > .empty .icon,
    .gradio-image .empty .icon {
      opacity: 1;
    }

    /* "no image" placeholder: centered in the whole gallery, not only in its top part */
    .block.gradio-gallery:has(> .empty) {
      position: relative;
    }

    .block.gradio-gallery > .empty {
      position: absolute;
      inset: 0;
      height: auto !important;
    }

    .block.gradio-gallery {
      .thumbnail-item {
        position: unset;
        background: ${token.colorBgContainer} !important;
        box-shadow: none;

        &.thumbnail-small {
          transform: none;
          border-radius: 4px;
          transition: var(--button-transition);
        }

        &.thumbnail-lg {
          border-radius: 5px;
          transition: var(--button-transition);
        }

        &:hover {
          transform: translateY(-2px);
          box-shadow:
            0 0 0 1px ${token.colorBorder},
            var(--thumbnail-shadow);
        }

        &.thumbnail-small:hover {
          transform: none;
          box-shadow: 0 0 0 1px ${token.colorBorder};
        }
      }

      > .grid-wrap {
        margin: -52px;
        padding: 60px;
      }
    }

    [id$='_gallery_container'] {
      min-height: 470px;

      > div:not([id$='_generate_box']) {
        flex-grow: 1;

        [id$='_gallery'] {
          flex-grow: 1;
        }
      }
    }
  `;
};
