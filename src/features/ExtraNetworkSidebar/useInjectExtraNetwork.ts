import { useRef } from 'react';

import { useInject } from '@/hooks/useInject';
import { useSelectorRef } from '@/hooks/useSelectorRef';

import { refreshExtraNetwork } from './refreshExtraNetwork';

export const useInjectExtraNetwork = (type: 'txt' | 'img') => {
  const tabReference = useSelectorRef(`div#tab_${type}2img`);
  const extraNetworkSidebarReference = useRef<HTMLDivElement>(null);
  useInject(extraNetworkSidebarReference, `div#${type}2img_extra_tabs`);
  useInject(tabReference, 'div.tabitem.gradio-tabitem', {
    id: `${type}2img_render`,
    onSuccess: () => {
      refreshExtraNetwork(type);
    },
    parent: `div#${type}2img_extra_tabs`,
  });

  // The JSON Builder needs the full page width: move it out of the sidebar, next to the generate
  // settings. The header shows it as its own tab (see Header/useNavBar).
  useInject(tabReference, `div#${type}2img_json_builder`, {
    parent: `div#${type}2img_extra_tabs`,
  });

  return extraNetworkSidebarReference;
};
