import { Theme, css } from 'antd-style';

/* Gradio 4 draws the filled part of a slider as a background image whose width it sets with
   an inline background-size, the rest is the background color. */
export default (token: Theme) => css`
  input[type='range'] {
    cursor: pointer;

    height: 4px;
    margin-top: 8px;

    appearance: none;
    background-color: ${token.colorFillSecondary} !important;
    background-image: linear-gradient(
      90deg,
      ${token.colorPrimaryActive},
      ${token.colorPrimary}
    ) !important;
    background-repeat: no-repeat !important;
    border-radius: 2px;
    outline: none;

    &::-webkit-slider-thumb {
      width: 14px !important;
      height: 14px !important;

      appearance: none;
      background: ${token.colorPrimary} !important;
      border: 2px solid ${token.colorPrimaryHover} !important;
      border-radius: 50% !important;
      box-shadow: 0 0 8px ${token.colorPrimary}99 !important;
    }

    &::-moz-range-thumb {
      width: 14px !important;
      height: 14px !important;

      background: ${token.colorPrimary} !important;
      border: 2px solid ${token.colorPrimaryHover} !important;
      border-radius: 50% !important;
      box-shadow: 0 0 8px ${token.colorPrimary}99 !important;
    }

    &:hover::-webkit-slider-thumb,
    &:active::-webkit-slider-thumb {
      background: ${token.colorPrimaryHover} !important;
      box-shadow: 0 0 12px ${token.colorPrimary} !important;
    }

    &:focus-visible::-webkit-slider-thumb {
      outline: 2px solid ${token.colorPrimaryHover};
      outline-offset: 2px;
    }
  }
`;
