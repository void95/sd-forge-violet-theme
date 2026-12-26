import { consola } from 'consola';
import {
  ArchiveRestore,
  ArrowDown,
  ArrowDownLeft,
  ArrowDownWideNarrow,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  ArrowUpDown,
  Book,
  Box,
  Brush,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  CornerRightUp,
  Crosshair,
  Dices,
  Download,
  FileArchive,
  FolderClosed,
  Grid2x2,
  Image,
  Laptop2,
  Maximize,
  Minimize,
  PanelRight,
  Paperclip,
  PencilRuler,
  Play,
  Plus,
  Redo,
  RefreshCcw,
  Save,
  Scaling,
  Search,
  Settings,
  Share2,
  SquarePen,
  Trash,
  Undo,
  Wand2,
  Webcam,
  X,
} from 'lucide-static';

const replaceIcon = (element: HTMLElement, emoji: string[], svg: string, size: number) => {
  if (!element?.textContent || !svg) return;
  for (const e of emoji) {
    if (element?.textContent?.includes(e)) {
      element.innerHTML = svg
        .replace(`width="24"`, `width="${size}"`)
        .replace(`height="24"`, `height="${size}"`);
    }
  }
};

/** Icon instead of the emoji, the text of the button stays */
const replaceEmoji = (element: HTMLElement, icons: [emoji: string, svg: string][]) => {
  const text = element.textContent?.trim() || '';
  const [emoji, svg] = icons.find(([e]) => text.startsWith(e)) || [];
  if (!emoji || !svg) return;
  element.innerHTML = svg.replace('width="24"', 'width="14"').replace('height="24"', 'height="14"');
  element.append(text.slice(emoji.length).trim());
};

export default () => {
  // SD Character Finder: every button has a label. The favorite button is rewritten by Gradio.
  for (const button of document.querySelectorAll<HTMLElement>('#sdcf_root .gradio-button')) {
    replaceEmoji(button, [
      ['🔍', Search],
      ['◀', ChevronLeft],
      ['▶', ChevronRight],
      ['➡️', ArrowRight],
      ['➕', Plus],
      ['📋', ClipboardList],
      ['💾', Save],
      ['↩', Undo],
      ['🗑️', Trash],
      ['⬇️', ArrowDown],
      ['✅', Check],
      ['✖', X],
    ]);
  }

  for (const button of document.querySelectorAll('button')) {
    // drawn by CSS, see styles/components/icons.ts
    if (button.classList.contains('models-info-card-btn') || button.closest('#sdcf_root')) continue;
    replaceIcon(button, ['🖌️'], SquarePen, 16);
    replaceIcon(button, ['🗃️'], FileArchive, 16);
    replaceIcon(button, ['🖼️'], Image, 16);
    replaceIcon(button, ['🎨️'], Brush, 16);
    replaceIcon(button, ['📂'], FolderClosed, 16);
    replaceIcon(button, ['🔄', '🔁', '♻️'], RefreshCcw, 16);
    replaceIcon(button, ['↙️'], ArrowDownLeft, 16);
    replaceIcon(button, ['⤴'], CornerRightUp, 16);
    replaceIcon(button, ['↕️'], ArrowDownWideNarrow, 16);
    replaceIcon(button, ['🗑️'], Trash, 16);
    replaceIcon(button, ['📋'], ClipboardList, 16);
    replaceIcon(button, ['💾'], Save, 16);
    replaceIcon(button, ['🎲️'], Dices, 16);
    replaceIcon(button, ['🪄'], Wand2, 16);
    replaceIcon(button, ['⚙️'], Settings, 16);
    replaceIcon(button, ['➡️'], ArrowRight, 16);
    replaceIcon(button, ['⇅'], ArrowUpDown, 16);
    replaceIcon(button, ['⇄'], ArrowRightLeft, 16);
    replaceIcon(button, ['🎴'], PanelRight, 16);
    replaceIcon(button, ['🌀'], ArchiveRestore, 16);
    replaceIcon(button, ['💥'], Play, 16);
    replaceIcon(button, ['📷'], Webcam, 16);
    replaceIcon(button, ['📝'], Laptop2, 16);
    replaceIcon(button, ['📐'], PencilRuler, 16);
    replaceIcon(button, ['⬇️'], ArrowDown, 16);
    replaceIcon(button, ['↩'], Undo, 16);
    replaceIcon(button, ['📒'], Book, 16);
    replaceIcon(button, ['📎'], Paperclip, 16);
    replaceIcon(button, ['📦'], Box, 16);
    replaceIcon(button, ['💞'], Share2, 16);
    replaceIcon(button, ['✨'], Scaling, 16);
  }

  // Forge's image field
  for (const button of document.querySelectorAll<HTMLElement>('.forge-container button')) {
    replaceIcon(button, ['⛶'], Maximize, 16);
    replaceIcon(button, ['➖'], Minimize, 16);
    replaceIcon(button, ['✠'], Crosshair, 16);
    replaceIcon(button, ['↪'], Redo, 16);
  }

  // Forge's JSON Builder (these emojis come without a variation selector)
  for (const button of document.querySelectorAll<HTMLElement>('.jb-root button')) {
    replaceIcon(button, ['🖼'], Image, 16);
    replaceIcon(button, ['🗑'], Trash, 16);
    replaceIcon(button, ['🔍'], Search, 16);
    replaceIcon(button, ['❔'], CircleHelp, 16);
  }

  for (const span of document.querySelectorAll('span')) {
    replaceIcon(span, ['⤡'], Maximize, 36);
    replaceIcon(span, ['⊞'], Grid2x2, 36);
    replaceIcon(span, ['🖫'], Download, 36);
    replaceIcon(span, ['×'], X, 36);
  }

  for (const a of document.querySelectorAll('a')) {
    replaceIcon(a, ['❮'], ArrowLeft, 36);
    replaceIcon(a, ['❯'], ArrowRight, 36);
  }
  consola.success('🤯 [icons] replace');
};
