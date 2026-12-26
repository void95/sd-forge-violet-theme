import { TabsNavProps } from '@lobehub/ui';
import { consola } from 'consola';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useSelectorHide } from '@/hooks/useSelectorHide';
import { selectors, useAppStore } from '@/store';

import { genNavList, getNavButtons } from './genNavList';

export const JSON_BUILDER_KEY = 'json_builder';
const GENERATE_TABS = ['tab_txt2img', 'tab_img2img'];

export const useNavBar = (mobile?: boolean) => {
  const [items, setItems] = useState<TabsNavProps['items']>([]);
  const navList = useMemo(() => genNavList(), []);
  const hasSidebar = useAppStore((s) => selectors.currentSetting(s).enableExtraNetworkSidebar);
  const onChange: TabsNavProps['onChange'] = useCallback(
    (id: string) => {
      consola.debug('🤯 [nav] onClick', id);
      const { currentTab, setJsonBuilderTab } = useAppStore.getState();
      let target = id;
      if (id === JSON_BUILDER_KEY) {
        // the builder works on the prompt of txt2img or img2img, whichever was open last
        target = GENERATE_TABS.includes(currentTab) ? currentTab : GENERATE_TABS[0];
        setJsonBuilderTab(target);
        if (target === currentTab) return;
      } else {
        setJsonBuilderTab('');
      }
      const index = navList.find((nav) => nav.id === target)?.index || 0;
      const buttonList = getNavButtons();
      buttonList[index].click();
    },
    [navList],
  );
  useSelectorHide('#tabs > .tab-nav:first-of-type');
  useEffect(() => {
    try {
      // SD Character Finder in Extra Networks leaves its own tab empty and hides Forge's button for it
      const isFinderMoved = gradioApp().querySelector('#sdcf_layout[data-layout="extra_networks"]');
      const tabs = navList
        .map(({ id, label }) => ({ id, label }))
        .filter(({ id }) => !(isFinderMoved && id === 'tab_sd_character_finder'));
      // without the sidebar the builder keeps its place between Forge's own tabs
      if (hasSidebar && gradioApp().querySelector('#txt2img_json_builder')) {
        // behind the tabs of Forge and the extensions, in front of Settings
        const settings = tabs.findIndex((item) => item.id === 'tab_settings');
        tabs.splice(settings < 0 ? tabs.length : settings, 0, { id: JSON_BUILDER_KEY, label: 'JSON Builder' });
      }
      const list: TabsNavProps['items'] = tabs.map((item) => {
        return {
          key: item.id,
          label: mobile ? <div onClick={() => onChange(item.id)}>{item.label}</div> : item.label,
        };
      });
      setItems(list.filter(Boolean));
      consola.success('🤯 [layout] inject - Header');
    } catch (error) {
      consola.error('🤯 [layout] inject - Header', error);
    }
  }, [mobile]);
  return {
    items,
    onChange,
  };
};
