import { Header as H, Tooltip } from '@lobehub/ui';
import { useTheme } from 'antd-style';
import { memo } from 'react';

import { Logo } from '@/components';
import { useAppStore } from '@/store';
import { type DivProps } from '@/types';

import Actions from './Actions';
import Nav from './Nav';

const Header = memo<DivProps>(({ children }) => {
  const { themeMode, version } = useAppStore((st) => ({
    themeMode: st.themeMode,
    version: st.version,
  }));
  const theme = useTheme();

  return (
    <H
      actions={<Actions themeMode={themeMode} />}
      actionsStyle={{ flex: 0 }}
      logo={
        <div style={{ alignItems: 'center', color: theme.colorText, display: 'flex' }}>
          <Tooltip title={`Violet Theme v${version}`}>
            <Logo />
          </Tooltip>
        </div>
      }
      nav={
        <>
          <Nav />
          {children}
        </>
      }
    />
  );
});

export default Header;
