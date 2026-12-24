import { Theme, css } from 'antd-style';

export default (token: Theme) => {
  return css`
    /* no padding transition: opening an accordion would reflow the whole column for 400 ms,
       which stutters while Gradio renders the opened content */
    .label-wrap {

      > span:not(.icon) {
        display: flex;
        gap: 8px;
        align-items: center;

        font-size: var(--text-md);
        font-weight: 600;
        line-height: 1;


        &::before {
          content: '';

          display: block;

          width: 8px;
          height: 8px;

          background: ${token.colorPrimary};
          border-radius: 4px;
        }

        /* Forge InputAccordion already shows an enable checkbox in the title */
        &:has(input[type='checkbox'])::before {
          display: none;
        }
      }

      &.open {
        padding-bottom: 16px;
        border-bottom: 1px dashed ${token.colorBorderSecondary};

        span {
          color: ${token.colorText};
        }
      }
    }

    /* snappy: no motion when opening, the arrow flips instantly too */
    .gradio-accordion > .label-wrap .icon {
      transition: none !important;
    }
  `;
};
