import { LayoutHeader, LayoutMain, LayoutSidebar } from '@lobehub/ui';
import isEqual from 'fast-deep-equal';
import { type ReactNode, memo, useEffect } from 'react';

import '@/locales/config';
import ImageInfo from '@/modules/ImageInfo/page';
import PromptHighlight from '@/modules/PromptHighlight/page';
import replaceIcon from '@/scripts/replaceIcon';
import { type PanelPosition, selectors, useAppStore } from '@/store';
import GlobalStyle from '@/styles';

import Content from '../features/Content';
import ExtraNetworkSidebar from '../features/ExtraNetworkSidebar';
import Footer from '../features/Footer';
import Header from '../features/Header';
import QuickSettingSidebar from '../features/QuickSettingSidebar';
import Share from '../features/Share';
import { useStyles } from './style';

export const HEADER_HEIGHT = 64;

const Index = memo(() => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const jsonBuilderOpen = useAppStore((s) => Boolean(selectors.jsonBuilderTab(s)));
  const { cx, styles } = useStyles({
    headerHeight: HEADER_HEIGHT,
    isPrimaryColor: Boolean(setting.primaryColor),
  });

  useEffect(() => {
    if (setting.enableHighlight) PromptHighlight();
    if (setting.enableImageInfo) ImageInfo();
    if (setting.svgIcon) {
      replaceIcon();
      // icons that extensions add later are drawn by CSS, see styles/components/icons.ts
      document.documentElement.dataset.violetIcons = '';
    }
  }, []);

  // Forge Neo port: quick settings and extra networks can dock at any edge
  const quickPosition = setting.sidebarPosition || 'left';
  const extraPosition = setting.extraNetworkSidebarPosition || 'right';

  // the JSON Builder uses the full width; the panel is only hidden because it holds Gradio's nodes
  const wrap = (position: PanelPosition, key: string, panel: ReactNode, hidden?: boolean) =>
    position === 'left' || position === 'right' ? (
      <LayoutSidebar
        className={styles.sidebar}
        headerHeight={HEADER_HEIGHT}
        key={key}
        style={{ display: hidden ? 'none' : undefined, flex: 0, zIndex: 50 }}
      >
        {panel}
      </LayoutSidebar>
    ) : (
      <div
        className={position === 'top' ? styles.dockTop : styles.dockBottom}
        key={key}
        style={hidden ? { display: 'none' } : undefined}
      >
        {panel}
      </div>
    );

  // quick settings at the top sit above the header with the tab bar (txt2img, img2img …)
  const quickAboveHeader = setting.enableSidebar && quickPosition === 'top';

  const panelsAt = (position: PanelPosition) => [
    setting.enableSidebar &&
      quickPosition === position &&
      position !== 'top' &&
      wrap(
        position,
        'quick',
        <QuickSettingSidebar headerHeight={HEADER_HEIGHT} placement={position} />,
      ),
    setting.enableExtraNetworkSidebar &&
      extraPosition === position &&
      wrap(
        position,
        'extra',
        <ExtraNetworkSidebar headerHeight={HEADER_HEIGHT} placement={position} />,
        jsonBuilderOpen,
      ),
  ];

  return (
    <>
      <GlobalStyle />
      {quickAboveHeader && (
        <div className={styles.aboveHeader}>
          <QuickSettingSidebar headerHeight={HEADER_HEIGHT} placement="top" />
        </div>
      )}
      <LayoutHeader headerHeight={HEADER_HEIGHT}>
        <Header />
      </LayoutHeader>
      <LayoutMain>
        <div className={styles.backgroundLite} />
        {panelsAt('left')}
        <div className={styles.center}>
          {panelsAt('top')}
          <div className={styles.centerRow}>
            <Content className={cx(!setting.enableSidebar && styles.quicksettings)} />
          </div>
          {panelsAt('bottom')}
        </div>
        <Share />
        {panelsAt('right')}
      </LayoutMain>
      <Footer />
    </>
  );
});

export default Index;
