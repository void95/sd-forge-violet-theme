import { type FullToken } from 'antd-style';

/** SD Character Finder inside the sidebar; the widths come from useCharacterFinder */
export const characterFinder = (token: FullToken) => `
  #sdcf_root {
    gap: 0;
    padding: 0 16px 16px !important;

    /* the sidebar is outside of Gradio's container, whose base styles are missing here */
    & :where(button:not(.gradio-button)) {
      cursor: pointer;
      font-family: inherit;
      color: inherit;
      background: transparent;
      border: none;
    }

    * {
      animation: none !important;
      transition: none !important;
    }

    > .sdcf-layout-marker,
    .sdcf-status:has(textarea:placeholder-shown),
    .gradio-html:has(.sdcf-jump-top),
    input[type='file'] {
      display: none !important;
    }

    .block {
      min-width: 0 !important;
      box-shadow: none;
    }

    .form {
      gap: 12px;
      min-width: 0 !important;
      background: transparent;
      border: none;
      box-shadow: none;
    }

    .block.gradio-textbox,
    .block.gradio-dropdown,
    .block.gradio-radio,
    .block.gradio-checkbox,
    .block.gradio-checkboxgroup,
    .block.gradio-number,
    .block.gradio-html,
    .block.gradio-markdown {
      padding: 0 !important;
      background: transparent;
      border: none !important;
    }

    .gap {
      gap: 10px;
    }

    .tabitem {
      padding: 0 !important;
      background: transparent;
    }

    /* tabs: Characters | Artists, then Results | Recent | Favorites, then List | Gallery */
    .tab-nav {
      display: flex;
      flex-wrap: nowrap;
      gap: 6px;
      margin: 0 0 10px;
      padding: 0;

      > button {
        overflow: hidden;
        flex: 1 1 auto !important;

        min-width: 0;
        height: 32px;
        padding: 0 8px !important;

        font-size: 13px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    .sdcf-view-tabs > .tab-nav {
      gap: 0;
      margin-bottom: 8px;
      padding: 2px;
      background: ${token.colorFillTertiary};
      border-radius: ${token.borderRadius}px;

      > button {
        height: 26px;
        font-size: 12px;
        background: transparent !important;
        border: none !important;

        &.selected {
          background: ${token.colorFill} !important;
          border-radius: ${token.borderRadiusSM}px !important;
        }
      }
    }

    button.gradio-button {
      display: flex;
      flex-wrap: nowrap;
      gap: 6px;
      align-items: center;
      justify-content: center;

      min-width: 0 !important;
      height: 34px !important;
      min-height: 34px !important;
      padding: 0 10px !important;

      font-size: 13px;
      line-height: 1;
      white-space: nowrap;

      border-radius: ${token.borderRadius}px;

      &.hidden,
      &.sdcf-hidden-trigger {
        display: none !important;
      }

      &.secondary {
        color: ${token.colorText};
        background: ${token.colorFillTertiary};

        &:hover {
          background: ${token.colorFill};
        }
      }

      svg {
        flex: none;
      }
    }

    /* search and filters */
    .sdcf-searchbar {
      gap: 6px;
      align-items: center;

      > .form {
        flex: 1 1 0 !important;
      }

      > button.gradio-button {
        flex: 0 0 auto !important;
      }

      textarea {
        height: 34px !important;
        overflow: hidden !important;
        padding: 7px 10px !important;
        font-size: 13px;
        line-height: 18px;
        white-space: nowrap;
      }
    }

    .block.gradio-accordion {
      padding: 0 12px !important;
      background: ${token.colorFillQuaternary};
      border: 1px solid ${token.colorBorderSecondary} !important;
      border-radius: ${token.borderRadius}px;

      > .label-wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;

        width: 100%;
        height: 34px;
        padding: 0;

        > span:not(.icon) {
          font-size: 13px;
        }

        > .icon {
          font-size: 10px;
          color: ${token.colorTextTertiary};
        }
      }

      > .label-wrap.open {
        margin-bottom: 12px;
      }

      &:has(> .label-wrap.open) {
        padding-bottom: 12px !important;
      }

      .gradio-row {
        flex-wrap: wrap;
        gap: 10px;
      }
    }

    /* Extra tags, Advanced: field above button, there is no room side by side */
    .sdcf-card-section .gradio-row,
    .sdcf-card-section .form {
      flex-direction: column;
      align-items: stretch;

      > * {
        flex: none !important;
        width: 100%;
      }
    }

    span[data-testid='block-info'] {
      margin-bottom: 4px;
      font-size: 12px;
      color: ${token.colorTextSecondary};
    }

    fieldset > .wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;

      > label {
        display: flex;
        gap: 6px;
        align-items: center;

        min-width: 0;
        padding: 5px 9px;

        font-size: 12px;
        white-space: normal;
        overflow-wrap: anywhere;

        background: ${token.colorFillTertiary};
        border: 1px solid transparent;
        border-radius: ${token.borderRadiusSM}px;

        &.selected {
          border-color: ${token.colorPrimary};
        }
      }
    }

    /* Recent: Save between sessions | Clear History */
    .tabitem > .gap > .gradio-row:not(.sdcf-pager) {
      flex-wrap: nowrap;
      gap: 8px;
      align-items: center;

      > .form {
        flex: 1 1 0 !important;
      }

      > button.gradio-button {
        flex: 0 0 auto !important;
        height: 30px !important;
        min-height: 30px !important;
        font-size: 12px;
      }
    }

    .gradio-checkbox label {
      display: flex;
      gap: 8px;
      align-items: center;
      font-size: 12px;
      line-height: 1.3;
      white-space: normal;

      input {
        flex: none;
      }

      span {
        margin: 0;
      }
    }

    /* list: compact rows, as high as the sidebar has room for */
    .sdcf-list-df {
      overflow: hidden;
      background: transparent;
      border: 1px solid ${token.colorBorderSecondary} !important;
      border-radius: ${token.borderRadius}px;

      .table-wrap {
        height: max(300px, calc(100vh - 560px)) !important;
        border: none;

        > button {
          display: block;
          overflow: hidden;
          width: 100%;
          padding: 0;
        }

        table {
          overflow: hidden auto;
          font-family: inherit;
        }
      }

      th,
      td {
        user-select: none;
        padding: 0 !important;
        background: transparent !important;
        border: none !important;
        border-bottom: 1px solid ${token.colorBorderSecondary} !important;
      }

      th {
        background: ${token.colorBgElevated} !important;
      }

      .cell-wrap {
        cursor: pointer;

        overflow: hidden;

        height: 32px;
        min-height: 0;
        padding: 0 10px;

        font-size: 12.5px;
        line-height: 32px;

        span {
          overflow: hidden;
          text-align: left;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }

      th .cell-wrap,
      td:nth-child(2) .cell-wrap {
        color: ${token.colorTextTertiary};
      }

      th .cell-wrap {
        font-size: 11px;
        text-transform: capitalize;
      }

      tbody tr:hover td {
        background: ${token.colorFillTertiary} !important;
      }

      tbody tr:not(:has(td:first-child span:not(:empty))) {
        pointer-events: none;
      }
    }

    .sdcf-pager {
      gap: 6px;
      align-items: center;
      justify-content: center;

      > button.gradio-button {
        flex: 0 0 34px !important;
        height: 30px !important;
        min-height: 30px !important;
        padding: 0 !important;
      }

      > .form {
        flex: 0 0 52px !important;
      }

      input {
        height: 30px;
        padding: 0 4px !important;
        font-size: 13px;
        text-align: center;
      }

      .prose div {
        margin: 0 !important;
        font-size: 12px;
        color: ${token.colorTextTertiary};
        white-space: nowrap;
      }
    }

    /* gallery */
    .sdcf-char-gallery {
      padding: 0;
    }

    .sdcf-col-list .sdcf-char-gallery .civmodellist {
      grid-template-columns: repeat(auto-fill, minmax(min(92px, 100%), 1fr)) !important;
      gap: 8px;
    }

    .sdcf-col-list .sdcf-artist-gallery .civmodellist {
      grid-template-columns: repeat(auto-fill, minmax(min(140px, 100%), 1fr)) !important;
    }

    .civmodelcard {
      max-width: none;
      background: ${token.colorFillQuaternary};
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${token.borderRadius}px;
      box-shadow: none;

      &:hover,
      &:focus-visible {
        transform: none;
        border-color: ${token.colorPrimary};
        box-shadow: 0 0 0 1px ${token.colorPrimary};
      }

      figcaption {
        padding: 18px 6px 6px;
        font-size: 11px;
      }

      /* the sources are a filter and stand on the character itself */
      .sdcf-card-source-badges {
        display: none;
      }
    }

    /* the character: picture, name, tags, buttons */
    .sdcf-mobile-nav {
      gap: 6px;

      button {
        height: 30px;
        padding: 0 10px;
        font-size: 13px;
        color: ${token.colorText};
        background: ${token.colorFillTertiary};
        border-radius: ${token.borderRadius}px;

        &:hover {
          background: ${token.colorFill};
        }
      }

      .sdcf-step button {
        padding: 0 12px;
        font-size: 18px;
      }
    }

    .sdcf-preview-wrap,
    .sdcf-preview-empty,
    .sdcf-artist-preview-wrap {
      min-height: 200px !important;
      font-size: 13px;
      background: ${token.colorFillQuaternary} !important;
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${token.borderRadius}px !important;
    }

    .sdcf-preview-wrap .sdcf-preview-image {
      height: auto !important;
      min-height: 0 !important;
      /* leaves room for the name, the tags and Send / Add */
      max-height: max(200px, calc(100vh - 620px));
      margin: 0;
    }

    /* below the header, which lies above the sidebar */
    .sdcf-preview-close {
      top: 80px;
    }

    .sdcf-card-head {
      flex-wrap: nowrap;
      gap: 8px;
      align-items: center;
    }

    textarea {
      font-size: 13px;
    }

    #sdcf_char_name textarea,
    #sdcf_artist_name textarea {
      overflow: hidden !important;
      field-sizing: content;

      width: 100%;
      height: auto !important;
      padding: 0 !important;

      font-size: 16px;
      line-height: 1.3;
      color: ${token.colorText};
      -webkit-text-fill-color: currentcolor;

      background: transparent !important;
      border: none !important;
    }

    #sdcf_char_series_out {
      margin-top: -6px;
    }

    #sdcf_char_series_out textarea {
      height: 18px !important;
      padding: 0 !important;
      font-size: 12px;
      line-height: 18px;
      color: ${token.colorTextTertiary};
      -webkit-text-fill-color: currentcolor;
      background: transparent !important;
      border: none !important;
    }

    #char_finder_tags_out textarea {
      overflow-y: auto !important;
      field-sizing: content;
      height: auto !important;
      min-height: 72px;
      max-height: 220px;
      line-height: 1.5;
    }

    .sdcf-actions,
    .sdcf-secondary-actions {
      flex-wrap: wrap;
      gap: 6px;

      > button.gradio-button {
        flex: 1 1 auto !important;
        padding: 0 8px !important;
      }
    }

    .sdcf-secondary-actions > button.gradio-button {
      flex: 1 1 auto !important;
      height: 30px !important;
      min-height: 30px !important;
      padding: 0 8px !important;
      font-size: 12px;
    }

    .sdcf-status textarea {
      height: 28px !important;
      padding: 4px 8px !important;
      font-size: 12px;
    }

    .sdcf-layout {
      align-items: start !important;
    }

    /* one column: the list, or the character that was clicked */
    &:not([data-violet-size='medium'], [data-violet-size='wide']) .sdcf-layout {
      grid-template-areas: 'list';
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;

      > .sdcf-col-image {
        position: static;
      }

      .sdcf-mobile-nav-wrap {
        display: block !important;
      }

      .sdcf-actions {
        position: static;
        padding: 0;
        border: none;
      }

      &:not(.sdcf-show-card) {
        > .sdcf-col-card,
        > .sdcf-col-image {
          display: none !important;
        }
      }

      &.sdcf-show-card {
        grid-template-areas: 'image' 'card';

        > .sdcf-col-list {
          display: none !important;
        }
      }
    }

    &[data-violet-size='medium'] .sdcf-layout {
      grid-template-areas: 'list image' 'list card';
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-rows: auto 1fr;

      > .sdcf-col-image {
        position: static;
      }
    }

    &[data-violet-size='wide'] .sdcf-layout {
      grid-template-areas: 'list card image';
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 0.8fr);
    }
  }
`;
