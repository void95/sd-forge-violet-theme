import { css } from 'antd-style';

// Gradio 4 (Forge Neo): use semantic selectors instead of Gradio 3 svelte hash classes
export default () => {
  return css`
    [id$='_settings'] {
      label.container {
        overflow: hidden;
        display: block !important;
      }
    }

    label {
      position: relative;
      min-width: 64px;
      text-overflow: ellipsis;
      white-space: nowrap;

      > span[data-testid='block-info'] {
        overflow: hidden;
        width: 100%;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  `;
};
