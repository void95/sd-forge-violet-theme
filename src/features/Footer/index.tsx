import { Footer as F } from '@lobehub/ui';
import isEqual from 'fast-deep-equal';
import { memo, useRef } from 'react';

import { useInject } from '@/hooks/useInject';
import { selectors, useAppStore } from '@/store';
import { type DivProps } from '@/types';

import { useStyles } from './style';

const Footer = memo<DivProps>(({ className, ...props }) => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const { cx, styles } = useStyles();
  const footerReference = useRef<HTMLDivElement>(null);

  useInject(footerReference, '#footer', {
    debug: '[layout] inject - Footer',
    onSuccess: (footer) => {
      if (!setting.confirmPageUnload) return;
      window.addEventListener('beforeunload', (event) => {
        if (footer?.isConnected) {
          event.preventDefault();
          return (event.returnValue = '');
        }
      });
    },
  });

  return (
    <div className={cx(styles.footer, className)} {...props}>
      <F
        bottom={<div ref={footerReference} />}
        // Forge Neo port: only Forge's own footer (API / Startup Profile / Reload UI), no LobeHub
        // promo columns or the external status badge
        columns={[]}
        contentMaxWidth={1280}
      />
    </div>
  );
});

export default Footer;
