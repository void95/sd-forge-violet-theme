import { createStyles } from 'antd-style';

export const useStyles = createStyles(
  (
    { css, token },
    {
      headerHeight = 64,
      size = 86,
      vertical = false,
    }: { headerHeight?: number; size?: number; vertical?: boolean },
  ) => ({
    body: css`
      height: 100%;
      padding: 0;

      .hide {
        display: none;
      }

      #txt2img_extra_search,
      #img2img_extra_search {
        width: 100% !important;
        max-width: unset !important;

        textarea {
          height: unset !important;
        }
      }

      #txt2img-extra-network-sidebar,
      #img2img-extra-network-sidebar {
        button.lg.secondary.gradio-button,
        #txt2img_extra_sort,
        #img2img_extra_sort {
          height: 34px !important;
          min-height: 34px !important;
        }

        .tabitem {
          position: relative;
          padding: 0 !important;
          background: transparent;
        }
      }

      .extra-network-pane {
        resize: none;
        height: 100%;
      }

      .extra-network-cards {
        overflow: hidden auto;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(${size}px, 1fr));
        flex: none !important;
        gap: 8px;

        max-height: 100%;
        padding: 16px;

        border: unset !important;

        /* layout/paint of the card grid stays inside it (no dropdowns live here) */
        contain: layout paint style;

        .name {
          background: unset !important;
        }

        /* only cards in view are rendered; the rest keep their size and render on scroll */
        .card {
          content-visibility: auto;
          contain-intrinsic-size: auto ${size}px auto ${Math.round(size * 1.5)}px;
        }

        .additional {
          position: relative !important;
        }

        &:has(.nocards) {
          display: flex;
          flex-direction: column;
        }
      }

      .extra-network-dirs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding-inline: 16px;

        > button.lg.secondary.gradio-button {
          padding: 4px 8px;
          font-size: 12px;
          line-height: 1;
        }
      }

      .extra-networks {
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;

        .pending {
          opacity: 1 !important;
        }

        .wrap.center.full.translucent {
          display: none !important;
        }

        /* header: tabs in an even grid, then toolbar / search / icon buttons each on full rows */
        .tab-nav {
          display: flex !important;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;

          margin: 0;
          padding: 16px;

          /* width from the label, the free space is shared: full names, rows fill up evenly */
          > button {
            overflow: hidden;
            flex: 1 0 auto !important;

            min-width: 0 !important;
            height: 32px !important;
            margin: 0 !important;
            padding: 0 10px !important;

            font-size: 13px !important;
            text-overflow: ellipsis;
            white-space: nowrap;

            &:first-child {
              display: none;
            }

            /* has its own tab in the header */
            &[id$='_json_builder-button'] {
              display: none;
            }

            /* shorter label for the Textual Inversion tab (the button text itself stays) */
            &[id$='_textual_inversion-button'] {
              font-size: 0 !important;

              &::after {
                content: 'Embeddings';
                font-size: 13px;
              }
            }
          }

          .extra-networks-controls-div {
            flex: 0 0 100%;
            width: 100%;
            height: unset !important;
          }

          /* Forge hides the other tabs' controls with an inline display:none */
          .extra-network-control:not([style*='none']) {
            display: flex !important;
          }

          .extra-network-control {
            position: relative;
            flex-wrap: wrap;
            gap: 8px;

            > .extra-network-control--search,
            > .models-info-toolbar {
              flex: 0 0 100%;
              width: 100%;
            }

            small {
              display: none;
            }

            > div:has(i) {
              position: relative;

              display: flex;
              flex: 1 1 0;
              align-items: center;
              justify-content: center;

              height: 32px;

              background: ${token.colorFillTertiary};
              border-radius: ${token.borderRadius}px;
            }
          }

          /* models-info toolbar: filter on its own row, Scan / Updates side by side */
          .models-info-toolbar {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            margin: 0;

            > select {
              grid-column: 1 / -1;
              width: 100%;
              height: 32px !important;
            }

            > button {
              justify-content: center;
              min-width: 0;
              height: 32px !important;
              padding: 0 8px !important;
              white-space: nowrap;
            }

            > [class*='progress'] {
              grid-column: 1 / -1;
            }
          }
        }

        .extra-network-subdirs {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          align-items: center;

          margin-bottom: 12px;
          padding: 0 !important;

          > button {
            cursor: pointer;

            zoom: 0.8;

            flex: 1;

            min-width: 100px;
            margin: 0;
          }
        }

        /* gradient instead of backdrop blur: dozens of blurred layers make every repaint slow */
        .actions {
          background: linear-gradient(to top, rgb(0 0 0 / 75%), rgb(0 0 0 / 35%) 70%, transparent);
          box-shadow: none !important;

          .name {
            overflow: hidden;
            display: block;

            font-weight: bold;
            text-overflow: ellipsis;
            text-shadow: 0 1px 1px rgb(0 0 0 / 90%);
            white-space: nowrap;
          }

          .additional {
            position: absolute;
            display: none;

            > ul {
              display: flex;
              align-items: center;
              justify-content: center;

              margin: 0;
              padding: 0;

              a {
                margin: 0 !important;
                padding: 0 !important;

                font-size: var(--text-md) !important;
                color: #fff;
                text-overflow: ellipsis;
                text-shadow: 1px 1px black;
                white-space: nowrap;
              }
            }
          }

          .description {
            a:hover {
              color: var(--link-text-color-hover);
            }
          }
        }

        .card {
          overflow: hidden;

          width: 100% !important;
          height: ${size * 1.5}px !important;
          margin: 0 !important;

          background-size: cover;
          border: 1px solid ${token.colorBorderSecondary};
          border-radius: ${token.borderRadiusSM}px;
          outline: none;


          .name {
            font-size: var(--text-sm) !important;
          }

          &:hover {
            border-color: ${token.colorPrimary};
            box-shadow: 0 0 0 1px ${token.colorPrimary};

            .additional {
              display: flex !important;
            }

            .name {
              word-break: break-word;
              line-break: auto;
              white-space: unset;
            }
          }

        }

        .button-row {
          padding: 0 4px;
          background: rgba(0, 0, 0, 50%);
          border-bottom-left-radius: ${token.borderRadius}px;

          > div {
            font-size: var(--text-md) !important;
            text-shadow: none !important;
          }
        }

        .metadata-button {
          &::before {
            /* not ℹ️: models-info uses that for its own details button */
            content: '📄' !important;
          }
        }

        .copy-path-button {
          &::before {
            content: '📋' !important;
          }
        }
      }

      div#txt2img_extra_networks,
      div#img2img_extra_networks {
        display: block !important;

        .tabitem.gradio-tabitem {
          padding: 0 !important;
          background: transparent;
        }

        .search {
          box-sizing: border-box;
          width: 100%;
          max-width: 100%;
          max-height: var(--button-lg-tool-height) !important;
          padding: 8px;
        }

        button {
          height: 32px !important;
        }
      }

      /* Compact layout for cards decorated by the models-info extension (its styles are made
         for wide cards; the sidebar cards are only ~${size}px wide) */
      .card.models-info-custom-card {
        /* snappy: models-info animates badges and buttons, not wanted here */
        &,
        * {
          transition: none !important;
        }

        .actions {
          gap: 2px;
          padding: 4px 6px !important;
          backdrop-filter: none;
          box-shadow: none !important;

          /* two lines instead of one: file names have no spaces, so break anywhere */
          .name {
            overflow: hidden !important;
            display: -webkit-box !important;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;

            font-size: ${size < 120 ? 11 : 13}px !important;
            line-height: 1.25;
            text-overflow: clip !important;
            text-shadow: 0 1px 2px rgb(0 0 0 / 90%);
            overflow-wrap: anywhere;
            white-space: normal !important;
          }

          .description {
            display: none !important;
          }
        }

        .models-info-version-badge {
          margin-top: 2px;
          padding: 1px 4px;
          font-size: 10px;
          line-height: 1.3;
        }

        .models-info-base-badge,
        .models-info-update-badge {
          top: 4px;
          left: 4px;
          overflow: hidden;
          max-width: calc(100% - 8px);
          padding: 1px 5px;
          font-size: 9px;
          letter-spacing: 0.3px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* below the base badge instead of overlapping it */
        .models-info-update-badge {
          top: 22px;
          right: auto;
        }

        .models-info-base-badge,
        .models-info-update-badge {
          max-width: calc(100% - 34px);
          backdrop-filter: none;
        }

        /* All card actions (models-info + Forge's own) sit behind a small ⋯ handle, so clicking
           the card to select the model no longer hits a button by accident. Hovering the handle
           opens a menu over the card. */
        .models-info-actions-row {
          inset: 4px 4px auto auto;
          transform: none !important;

          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          align-content: center;
          justify-content: center;

          width: 22px;
          max-width: none;
          height: 22px;
          padding: 0;

          background: rgb(0 0 0 / 60%) !important;
          border-radius: 11px;
          box-shadow: none;
          backdrop-filter: none;
          -webkit-backdrop-filter: none;

          &::before {
            content: '⋯';
            width: 22px;
            font-size: 16px;
            line-height: 22px;
            color: #fff;
            text-align: center;
          }

          > button {
            display: none !important;
          }
        }

        .button-row {
          display: none !important;
        }

        &:has(.models-info-actions-row:hover, > .button-row:hover) {
          .models-info-actions-row {
            inset: 0;

            display: grid;
            grid-template-columns: repeat(3, minmax(0, 26px));

            width: auto;
            height: auto;
            padding: 8px 2px 42px;

            background: rgb(0 0 0 / 72%) !important;
            border-radius: 0;

            &::before {
              display: none;
            }

            > button {
              display: flex !important;
              width: 100% !important;
              height: 26px !important;
              font-size: var(--violet-emoji-size, 13px) !important;
            }
          }

          .button-row {
            position: absolute;
            z-index: 90;
            inset: auto auto 8px 50%;
            transform: translateX(-50%);

            /* same three columns as above. Forge adds the metadata button only for files that
               contain metadata; a dimmed one keeps its place, so every menu looks the same */
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 26px));
            gap: 4px;
            justify-content: center;

            width: 100%;
            padding: 0 2px;

            background: transparent;

            .copy-path-button {
              order: 1;
            }

            .metadata-button {
              order: 2;
            }

            .edit-button {
              order: 3;
            }

            /* a real button's look; its icon comes from styles/components/icons.ts */
            &:not(:has(.metadata-button))::after {
              content: '📄';

              display: flex;
              order: 2;
              align-items: center;
              justify-content: center;

              height: 26px;

              font-size: var(--text-md);

              opacity: 0.3;
              background: rgb(255 255 255 / 12%);
              border-radius: 50%;
            }

            > div {
              display: flex;
              align-items: center;
              justify-content: center;

              width: 100%;
              height: 26px;
              padding: 0;

              background: rgb(255 255 255 / 12%);
              border-radius: 50%;
            }
          }
        }

        /* hover: full name and version, the dark area grows upwards over the preview */
        &:hover {
          .actions {
            background: rgb(0 0 0 / 82%) !important;
          }

          .actions .name {
            display: block !important;
            -webkit-line-clamp: unset;
          }

          .models-info-version-badge {
            white-space: normal;
            overflow-wrap: anywhere;
          }
        }

        &:hover .actions .description {
          display: none !important;
        }
      }

      textarea {
        resize: none;
        overflow-y: hidden !important;
        font-family: ${token.fontFamily};
      }
    `,
    container: css`
      height: ${vertical ? '100%' : `calc(100vh - ${headerHeight}px)`};

      /* docked top/bottom: the panel is wide, so filter / search / icons share one row */
      ${vertical
        ? `
        && .tab-nav {
          padding: 12px 16px;

          > button {
            flex: 0 1 auto !important;
            min-width: 110px !important;
          }

          .extra-network-control {
            flex-wrap: nowrap !important;
            align-items: center;

            > .models-info-toolbar {
              display: flex !important;
              flex: 0 1 460px !important;
              width: auto !important;

              > select {
                flex: 1 1 160px !important;
                width: auto !important;
              }

              > button {
                flex: 0 0 auto !important;
              }
            }

            > .extra-network-control--search {
              flex: 1 1 240px !important;
              width: auto !important;
            }

            > div:has(i) {
              flex: 0 0 40px !important;
            }
          }
        }
      `
        : ''}
    `,
  }),
);
