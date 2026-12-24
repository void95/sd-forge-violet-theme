import {
  type DivProps,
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

import Inner from './Inner';
import { useStyles } from './style';

export interface QuickSettingSidebarProps extends DivProps {
  headerHeight: number;
  placement?: PanelPosition;
}

const QuickSettingSidebar = memo<QuickSettingSidebarProps>(({ headerHeight, placement = 'left' }) => {
  const { mobile } = useResponsive();
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const [expand, setExpand] = useState<boolean>(mobile ? false : setting.sidebarExpand);
  const [pin, setPin] = useState<boolean>(setting.sidebarFixedMode === 'fixed');
  const [width, setWidth] = useState<number>(setting.sidebarWidth);
  const vertical = placement === 'top' || placement === 'bottom';
  const { styles, theme } = useStyles({ headerHeight, vertical, width });
  const { t } = useTranslation();

  useEffect(() => {
    if (mobile) setExpand(false);
  }, [mobile]);

  // docked top/bottom the panel always takes its own space and grows with its content
  const mode = mobile || vertical ? 'fixed' : pin ? 'fixed' : 'float';

  const inner = (
    <DraggablePanelContainer
      className={styles.container}
      style={
        vertical ?
          undefined :
          mode === 'float' ?
            { background: theme.colorBgContainer, minWidth: setting.sidebarWidth } :
            { minWidth: setting.sidebarWidth }
      }
    >
      {/* docked top/bottom: no title row, collapse with the tab on the panel edge */}
      {!vertical && (
        <DraggablePanelHeader
          className={styles.header}
          pin={pin}
          position={placement === 'right' ? 'right' : 'left'}
          setExpand={setExpand}
          setPin={setPin}
          title={t('sidebar.quickSetting')}
        />
      )}
      <Inner />
    </DraggablePanelContainer>
  );

  return (
    <DraggablePanel
      className={vertical && expand ? styles.verticalPanel : undefined}
      defaultSize={vertical ? { height: 'auto' } : { width: setting.sidebarWidth }}
      expand={expand}
      minWidth={vertical ? undefined : setting.sidebarWidth}
      mode={mode}
      onExpandChange={setExpand}
      onSizeChange={(_, size) => size?.width && setWidth(Number.parseInt(String(size.width)))}
      pin={pin}
      placement={placement}
      resize={vertical ? false : undefined}
      showHandlerWhenUnexpand={vertical}
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {vertical ? inner : <LayoutSidebarInner>{inner}</LayoutSidebarInner>}
    </DraggablePanel>
  );
});

export default QuickSettingSidebar;
