import { createStyles } from 'antd-style';

export const useStyles = createStyles(
  (
    { css, token },
    {
      headerHeight = 64,
      vertical = false,
      width,
    }: { headerHeight?: number; vertical?: boolean; width: number },
  ) => ({
    /* docked top/bottom: no inner scrolling, the panel is as tall as its content */
    verticalPanel: css`
      &,
      .draggable-panel-fixed,
      .draggable-panel-fixed > div {
        overflow: visible !important;
        height: auto !important;
        max-height: none !important;
      }
    `,
    /* side panel title: left aligned and quiet, buttons at the edges */
    header: css`
      justify-content: flex-start !important;
      padding-block: 10px !important;
      font-size: 13px;
      font-weight: 600;
      color: ${token.colorTextSecondary};

      > :last-child {
        margin-left: auto;
      }
    `,
    container: css`
      height: ${vertical ? 'auto' : `calc(100vh - ${headerHeight}px)`};
      ${vertical ? 'overflow: visible !important;' : ''}

      ${vertical ? '> div { overflow: visible !important; height: auto !important; }' : ''}

      /* the sidebar is on the left, so its dropdown lists may grow wider than the sidebar */
      ul.options {
        max-width: min(640px, calc(100vw - ${vertical ? 32 : width}px)) !important;
      }

      #quicksettings {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: stretch;

        width: 100%;

        > * {
          flex: 1;

          width: 100% !important;
          min-width: unset !important;
          max-width: unset !important;
          margin: 0;
          padding: 0;
        }

        gap: 12px;

        /* Forge Neo groups quick settings into .quicksettings_row rows: stack their items */
        > .quicksettings_row {
          flex: none;
          flex-flow: row wrap;
          gap: 12px !important;
          align-items: flex-end;

          > * {
            flex: 1 1 100% !important;
            width: 100% !important;
            min-width: unset !important;
            max-width: unset !important;
            margin: 0 !important;
          }

          > button.gradio-button.tool {
            flex: 0 0 36px !important;
            width: 36px !important;
            margin-bottom: 2px !important;
          }

          /* keep a refresh button on the same line as the control before it */
          > div:has(+ button.gradio-button.tool),
          > div:has(+ .hidden + button.gradio-button.tool),
          > div:has(+ .hidden + .hidden + button.gradio-button.tool) {
            flex: 1 1 calc(100% - 48px) !important;
            width: calc(100% - 48px) !important;
          }
        }

        .head > label {
          min-width: unset;
          max-width: 60%;
          margin-right: 12px;
        }

        /* number fields without the tiny up/down arrows */
        input[type='number'] {
          appearance: textfield;
        }

        input[type='number']::-webkit-inner-spin-button,
        input[type='number']::-webkit-outer-spin-button {
          margin: 0;
          appearance: none;
        }

        /* calm, uniform labels: small and muted, the values stand out */
        [data-testid='block-info'] {
          margin-bottom: 6px;
          font-size: 12px;
          font-weight: 500;
          line-height: 20px;
          color: ${token.colorTextSecondary};
        }

        /* slider: label and value share one line, the track sits right below */
        .gradio-slider {
          .head {
            align-items: center;
            margin-bottom: 4px;
          }

          .head [data-testid='block-info'] {
            margin-bottom: 0;
          }

          .head input[type='number'] {
            width: 56px !important;
            height: 24px !important;
            text-align: center;
          }

          .reset-button {
            display: none;
          }
        }

        input[type='color'] {
          width: 100%;
        }

        input[type='number'],
        textarea {
          resize: none;
          box-sizing: border-box;
          height: 28px !important;
          padding: 4px !important;
        }

        textarea {
          width: 100%;
        }

        span:not(.icon-wrap, .token-remove) {
          overflow: hidden;
          width: 100%;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* Gradio 4 multiselect: tokens shrink with the sidebar instead of overflowing it */
        .multiselect .wrap-inner {
          flex-wrap: wrap;
          min-width: 0;
        }

        /* Single-select dropdowns: long names (e.g. checkpoints) must not push the box wider */
        .gradio-dropdown:not(.multiselect) {
          .secondary-wrap {
            box-sizing: border-box;
            width: 100% !important;
            min-width: 0 !important;
          }

          .secondary-wrap input {
            box-sizing: border-box;
            width: 100% !important;
            min-width: 0 !important;
            padding-right: 24px !important;
            text-overflow: ellipsis;
          }
        }

        /* Forge Neo pins the VAE / Text Encoder box to 40px x 20vw for its top bar layout */
        #setting_sd_modules {
          div.wrap,
          div.wrap-inner {
            height: auto !important;
            min-width: 0 !important;
            min-height: 36px;
          }

          div.wrap-inner {
            position: relative;
            gap: 4px;
            padding: 4px 60px 4px 4px !important;
          }

          /* full module names: chips wrap onto a second line instead of cutting the name */
          div.token {
            max-width: 100%;
            height: auto;
            min-height: 28px;
            margin: 0;
            padding-block: 4px;

            > span {
              overflow: visible !important;
              line-height: 16px;
              text-overflow: clip !important;
              white-space: normal !important;
              overflow-wrap: anywhere;
            }
          }

          /* "clear all" and the arrow sit side by side in the top-right corner */
          div.secondary-wrap {
            position: absolute;
            top: 4px;
            right: 8px;

            display: flex;
            flex: none;
            gap: 8px;
            align-items: center;

            width: auto !important;
            min-width: 0 !important;
            height: 28px;

            input {
              width: 0 !important;
              min-width: 0 !important;
              padding: 0 !important;
            }

            .icon-wrap {
              position: static;
              display: flex;
              align-items: center;
              transform: none;
            }
          }
        }

        .multiselect .token {
          overflow: hidden;
          max-width: 100%;

          > span {
            min-width: 0;
          }
        }

        .icon-wrap {
          flex: none;
          width: auto !important;
        }

        .dropdown-arrow {
          width: 18px;
          min-width: 16px;
          height: 18px;
          min-height: 16px;
        }

        div.gradio-dropdown {
          min-width: unset !important;
        }
      }

      /* side panel: one clean column */
      ${vertical
        ? ''
        : `
        #quicksettings {
          padding: 16px !important;
          gap: 16px !important;

          /* Forge's model row and your own quick settings read as two groups */
          > .quicksettings_row + .quicksettings_row:has(> :not(.hidden)) {
            padding-top: 16px !important;
            border-top: 1px solid ${token.colorBorderSecondary};
          }

          .gradio-slider .slider_input_container,
          .gradio-slider input[type='range'] {
            box-sizing: border-box;
            padding-inline: 2px;
          }
        }

        /* the refresh button moves into the label line of the VAE / Text Encoder field,
           so the selected modules get the full width */
        @supports (anchor-name: --a) {
          #quicksettings > .quicksettings_row:has(> #setting_sd_modules) {
            position: relative;
          }

          #quicksettings #setting_sd_modules {
            flex: 1 1 100% !important;
            width: 100% !important;
            anchor-name: --lobe-modules;
          }

          /* extensions may put hidden elements in between, so match the button by its id */
          #quicksettings #setting_sd_modules ~ button#forge_refresh_checkpoint.tool {
            position: absolute;
            position-anchor: --lobe-modules;
            top: calc(anchor(top) - 2px);
            right: anchor(right);
            left: auto;

            width: 24px !important;
            min-width: 24px !important;
            height: 24px !important;
            min-height: 24px !important;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `}

      /* docked top/bottom: one tidy band, settings side by side */
      ${vertical
        ? `
        #quicksettings {
          flex-flow: row wrap !important;
          align-items: flex-end;
          padding: 12px 16px 14px !important;

          gap: 12px 16px !important;

          /* rows dissolve: every setting is one item of a single wrapping line */
          > .quicksettings_row {
            display: contents !important;

            > *,
            > div:has(+ button.gradio-button.tool),
            > div:has(+ .hidden + button.gradio-button.tool),
            > div:has(+ .hidden + .hidden + button.gradio-button.tool) {
              flex: 1 1 180px !important;
              width: auto !important;
              min-width: 150px !important;
            }

            > .hidden {
              display: none !important;
            }

            /* the refresh button hugs the field before it */
            > button.gradio-button.tool {
              flex: 0 0 36px !important;
              min-width: 36px !important;
              height: 36px !important;
              margin: 0 0 0 -8px !important;
            }

            /* short values stay narrow, model names get the room */
            > #forge_ui_preset {
              flex: 0 1 150px !important;
              min-width: 120px !important;
            }

            > #setting_sd_model_checkpoint {
              flex: 3 1 260px !important;
            }

            > #setting_sd_modules {
              flex: 3 1 300px !important;
            }

            > .gradio-slider {
              flex: 1 1 180px !important;
            }
          }

          /* every field lines up on the same 36px band */
          .gradio-dropdown .wrap {
            min-height: 36px;
          }

          .gradio-slider {
            padding-bottom: 6px !important;
          }
        }
      `
        : ''}

    `,
  }),
);
