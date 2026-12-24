import { Theme, css } from 'antd-style';

export default (token: Theme) => css`
  .tabitem,
  .gradio-tabitem {
    padding: 16px !important;
    background: ${token.colorBgContainer};
    border: none !important;
    border-radius: ${token.borderRadius}px;
  }

  #tabs {
    > .tabitem.gradio-tabitem {
      background: transparent !important;
    }
  }

  .tab-nav {
    gap: 8px;
    margin-bottom: 8px;
    border: none !important;

    button {
      cursor: pointer;

      display: block;
      flex: 1 !important;

      min-width: 100px;
      padding: 8px !important;

      font-size: var(--text-md);
      color: ${token.colorTextTertiary} !important;

      background: ${token.colorFillTertiary} !important;
      border: none !important;
      border-radius: 4px !important;

      transition: var(--button-transition);

      &:hover {
        color: ${token.colorText} !important;
        background: ${token.colorFill} !important;
        border: none !important;
      }

      &.selected {
        font-weight: 600;
        color: ${token.colorText} !important;

        background: ${token.colorFillSecondary} !important;
        border: none !important;
        border-bottom: 2px solid ${token.colorPrimary} !important;
        border-bottom-right-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
      }
    }
  }

  #tab_settings {
    /* Forge Neo lays #settings out as a grid (nav column + content), so no fixed widths here */
    #settings > .tab-nav {
      width: auto;
      min-width: 0;

      button {
        width: 100%;
        background: transparent !important;

        &.selected {
          color: ${token.colorPrimary} !important;
          background: transparent !important;
          border: none !important;
          border-radius: 0 !important;
        }
      }

      .settings-category {
        display: block;
        margin: 12px 0 4px;
        font-size: var(--text-sm);
        color: ${token.colorTextDescription};
        text-decoration: none;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        white-space: nowrap;
      }

      button {
        text-align: start;
        white-space: normal;
      }

      #settings_show_all_pages {
        width: auto;
        background: ${token.colorFillTertiary} !important;
        border: 1px solid ${token.colorBorderSecondary};
        border-radius: ${token.borderRadius}px !important;

        &:hover {
          background: ${token.colorFill} !important;
          border-color: ${token.colorBorder} !important;
        }
      }
    }

    .tabitem {
      margin-left: 0;
    }

    #settings_search {
      margin: 0 0 var(--spacing-xl);
    }

    /* Forge scrolls to "Apply settings" after every click in the list: stop below the header */
    #settings_submit {
      scroll-margin-top: 80px;
    }

    /* setting names carry their explanation in the label: wrap them, never cut them off */
    #settings > div:not(.tab-nav) {
      label,
      label > span[data-testid='block-info'],
      span[data-testid='block-info'] {
        overflow: visible;
        line-height: 1.5;
        text-overflow: clip;
        white-space: normal;
        overflow-wrap: anywhere;
      }

      .gradio-slider .head {
        gap: 12px;
        align-items: flex-start;

        > label {
          flex: 1;
          min-width: 0;
        }
      }

      /* long values (e.g. paths) show completely instead of ending in the middle of a line */
      textarea {
        field-sizing: content;
        overflow-y: auto !important;
        height: auto !important;
        max-height: 320px;
      }
    }
  }
`;
