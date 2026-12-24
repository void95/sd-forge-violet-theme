import { DraggablePanelBody } from '@lobehub/ui';
import { memo, useRef } from 'react';

import { useInject } from '@/hooks/useInject';
import { type DivProps } from '@/types';

// Forge Neo port: only the quick settings, the prompt editor tab was removed
const Inner = memo<DivProps>(() => {
  const sidebarReference = useRef<HTMLDivElement>(null);

  useInject(sidebarReference, '#quicksettings', {
    debug: '[layout] inject - QuickSettingSidebar',
  });

  return (
    <DraggablePanelBody>
      <div ref={sidebarReference} />
    </DraggablePanelBody>
  );
});

export default Inner;
