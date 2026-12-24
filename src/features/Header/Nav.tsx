import { Burger, TabsNav } from '@lobehub/ui';
import { useResponsive } from 'antd-style';
import { memo, useState } from 'react';

import { selectors, useAppStore } from '@/store';

import { JSON_BUILDER_KEY, useNavBar } from './useNavBar';

const Nav = memo(() => {
  const currentTab = useAppStore(selectors.currentTab);
  const jsonBuilderTab = useAppStore(selectors.jsonBuilderTab);
  const { mobile } = useResponsive();
  const { items, onChange } = useNavBar(mobile);
  const [opened, setOpened] = useState(false);

  if (mobile) return <Burger items={items} opened={opened} setOpened={setOpened} />;

  return <TabsNav activeKey={jsonBuilderTab ? JSON_BUILDER_KEY : currentTab} items={items} onChange={onChange} />;
});

export default Nav;
