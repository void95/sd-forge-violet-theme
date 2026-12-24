import {
  DraggablePanel,
  DraggablePanelContainer,
  DraggablePanelHeader,
  LayoutSidebarInner,
} from '@lobehub/ui';
import { useResponsive } from 'antd-style';
import isEqual from 'fast-deep-equal';
import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type PanelPosition, selectors, useAppStore } from '@/store';
import { type DivProps } from '@/types';

import Inner from './Inner';
import { useStyles } from './style';

export interface ExtraNetworkSidebarProps extends DivProps {
  headerHeight: number;
  placement?: PanelPosition;
}

const ExtraNetworkSidebar = memo<ExtraNetworkSidebarProps>(({ headerHeight, placement = 'right' }) => {
  const { mobile } = useResponsive();
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const [expand, setExpand] = useState<boolean>(mobile ? false : setting.extraNetworkSidebarExpand);
  const [pin, setPin] = useState<boolean>(setting.extraNetworkFixedMode === 'fixed');
  const vertical = placement === 'top' || placement === 'bottom';
  const { styles, theme } = useStyles({ headerHeight, vertical });
  const { t } = useTranslation();

  useEffect(() => {
    if (mobile) setExpand(false);
  }, [mobile]);

  const mode = mobile ? 'fixed' : pin ? 'fixed' : 'float';

  return (
    <DraggablePanel
      defaultSize={
        vertical ?
          { height: setting.extraNetworkSidebarHeight || 380 } :
          { width: setting.extraNetworkSidebarWidth }
      }
      expand={expand}
      minHeight={vertical ? 160 : undefined}
      minWidth={vertical ? undefined : setting.extraNetworkSidebarWidth}
      mode={mode}
      onExpandChange={setExpand}
      pin={pin}
      placement={placement}
    >
      <LayoutSidebarInner>
        <DraggablePanelContainer
          className={styles.container}
          style={
            vertical ?
              { background: mode === 'float' ? theme.colorBgContainer : undefined } :
              mode === 'float' ?
                { background: theme.colorBgContainer, minWidth: setting.extraNetworkSidebarWidth } :
                { minWidth: setting.extraNetworkSidebarWidth }
          }
        >
          <DraggablePanelHeader
            pin={pin}
            position={placement === 'left' ? 'left' : 'right'}
            setExpand={setExpand}
            setPin={setPin}
            title={t('sidebar.extraNetwork')}
          />
          <Inner />
        </DraggablePanelContainer>
      </LayoutSidebarInner>
    </DraggablePanel>
  );
});

export default ExtraNetworkSidebar;
