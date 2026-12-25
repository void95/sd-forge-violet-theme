import { Theme, css } from 'antd-style';
import {
  ArrowUp,
  Box,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileText,
  Globe,
  Info,
  Pencil,
  Search,
  Settings,
  Tag,
  Trash,
  Wrench,
  X,
} from 'lucide-static';

const svgUrl = (svg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg.replaceAll(/\s+/g, ' ').trim())}")`;

/** Line icon in the text color of its element. Pure CSS, so it survives extensions rewriting the text. */
const icon = (svg: string, size: number) => `
  content: '' !important;
  display: block;
  flex: none;
  width: ${size}px;
  height: ${size}px;
  background: currentcolor;
  mask: ${svgUrl(svg)} center / contain no-repeat;
`;

const cardButton = (name: string, svg: string) => `
  .models-info-card-btn.models-info-btn-${name}::before { ${icon(svg, 14)} }
`;

const forgeButton = (selector: string, svg: string) => `
  .extra-network-cards .card .button-row ${selector} { ${icon(svg, 14)} }
`;

// the label is written by Model Companion together with an emoji, so it is repeated here
const labelButton = (selector: string, label: string, svg: string) => `
  ${selector} {
    /* the hidden text is a flex item too, so the gap counts twice */
    gap: 3px;
    font-size: 0 !important;

    &::before { ${icon(svg, 14)} }
    &::after {
      content: '${label}';
      font-size: 13px;
    }
  }
`;

export default (token: Theme) => {
  // drawn with a fixed color: a background image cannot use currentcolor
  const placeholder = svgUrl(
    Box.replace('currentColor', token.colorPrimary).replace('stroke-width="2"', 'stroke-width="1.5" opacity="0.6"'),
  );

  return css`
    /* cards without a preview image: Forge's light gray picture does not fit the theme */
    .extra-network-pane .extra-network-cards .card,
    .standalone-card-preview.card {
      background-color: ${token.colorFillQuaternary} !important;
      background-image: ${placeholder} !important;
      background-repeat: no-repeat !important;
      background-position: center 42% !important;
      background-size: 28px 28px !important;
    }

    /* line icons instead of emojis (setting "SVG icons") */
    html[data-violet-icons] {
      /* hides the emojis in the card menu, see ExtraNetworkSidebar/style.ts */
      --violet-emoji-size: 0px;

      ${cardButton('open', Globe)}
      ${cardButton('trigger', Tag)}
      ${cardButton('info', Info)}
      ${cardButton('edit', Settings)}
      ${cardButton('rename', Pencil)}
      ${cardButton('delete', Trash)}

      ${forgeButton('.copy-path-button::before', ClipboardList)}
      ${forgeButton('.metadata-button::before', FileText)}
      ${forgeButton('.edit-button::before', Wrench)}

      /* dimmed stand-in for the missing metadata button */
      .extra-network-cards .card .button-row:not(:has(.metadata-button))::after {
        content: '' !important;
        background:
          ${svgUrl(FileText.replace('currentColor', '#fff'))} center / 14px no-repeat,
          rgb(255 255 255 / 12%) !important;
      }

      ${labelButton('.models-info-scan-btn', 'Scan', Search)}
      ${labelButton('.models-info-update-btn', 'Updates', ArrowUp)}
      ${labelButton("[data-running='true'] .models-info-scan-btn", 'Cancel', X)}
      ${labelButton("[data-updating='true'] .models-info-update-btn", 'Cancel', X)}

      .card.models-info-custom-card .models-info-update-badge {
        display: flex;
        gap: 1px;
        align-items: center;
        font-size: 0;

        &::before { ${icon(ArrowUp, 9)} }
        &::after {
          content: 'Update';
          font-size: 9px;
        }
      }

      .jb-root .jb-expand-items {
        font-size: 0 !important;

        &::before { ${icon(ChevronUp, 16)} }
        &[aria-expanded='true']::before { ${icon(ChevronDown, 16)} }
      }
    }
  `;
};
