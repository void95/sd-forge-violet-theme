import { Theme, css } from 'antd-style';

export default (token: Theme) => css`
  .gradio-dropdown {
    .wrap,
    input {
      cursor: pointer;
    }

    .container .wrap {
      .wrap-inner input {
        font-size: var(--text-sm);
        line-height: 0;
      }
    }
  }

  .dropdown-arrow {
    margin: 0 !important;
  }

  ul.options {
    display: block !important;

    margin: 0 !important;
    padding: 4px !important;

    background: ${token.colorBgElevated} !important;
    border: 1px solid ${token.colorBorder} !important;
    border-radius: ${token.borderRadius}px !important;
    box-shadow: ${token.boxShadow};

    /* show full option names: grow with the text (Gradio pins the list to the input width),
       wrap only when the cap is reached */
    width: max-content !important;
    max-width: min(480px, calc(100vw - 32px)) !important;

    li {
      overflow: hidden;
      display: block !important;

      padding: 5px 8px !important;

      line-height: 1.35 !important;
      overflow-wrap: anywhere;
      white-space: normal;

      border-radius: ${token.borderRadiusSM}px !important;

      &.selected {
        color: ${token.colorText} !important;
        background: ${token.colorFill} !important;
      }

      &.active:not(.selected) {
        color: black !important;
        background: ${token.yellow} !important;
      }

      &:hover {
        color: ${token.colorText} !important;
        background: ${token.colorFillSecondary} !important;
      }
    }
  }
`;
