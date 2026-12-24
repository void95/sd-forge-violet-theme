import { useEffect } from 'react';

import { useAppStore } from '@/store';

/**
 * "Send to Prompt" fills the prompt of the generate tab, which the JSON Builder tab hides: go back
 * to it once the builder has written its values. The height is the last one it writes, and it
 * writes nothing while a field is missing.
 */
export const useJsonBuilderReturn = () => {
  useEffect(() => {
    let sending = false;
    const onClick = (event: Event) => {
      sending = Boolean((event.target as HTMLElement)?.closest?.('.jb-send-prompt'));
    };
    const onInput = (event: Event) => {
      if (!sending) return;
      if (!(event.target as HTMLElement)?.closest?.('#txt2img_height, #img2img_height')) return;
      sending = false;
      useAppStore.getState().setJsonBuilderTab('');
      window.scrollTo({ top: 0 });
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('input', onInput, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('input', onInput, true);
    };
  }, []);
};
