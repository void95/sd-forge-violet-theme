import { useTheme } from 'antd-style';
import isEqual from 'fast-deep-equal';
import { getLuminance } from 'polished';
import { type CSSProperties, memo } from 'react';
import { Flexbox } from 'react-layout-kit';

import { selectors, useAppStore } from '@/store';

import CustomLogo from './CustomLogo';

export interface LogoProps {
  size?: number;
  style?: CSSProperties;
}

const Logo = memo<LogoProps>(({ size = 32, style }) => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const themeMode = useAppStore(selectors.themeMode);
  const theme = useTheme();

  if (setting.logoType === 'custom') {
    return (
      <CustomLogo
        logoCustomTitle={setting.logoCustomTitle}
        logoCustomUrl={setting.logoCustomUrl}
        size={size}
        style={style}
      />
    );
  }

  // Forge Neo port: local wordmark (Lobe's logos are images loaded from external servers)
  const mark = Math.round(size * 0.8);
  return (
    <Flexbox align={'center'} gap={8} horizontal style={{ flex: 'none', ...style }}>
      <svg aria-hidden height={mark} viewBox="0 0 24 24" width={mark}>
        <rect fill={theme.colorPrimary} height="24" rx="6" width="24" />
        <path
          d="M12 4.5c.6 3.9 3.6 6.9 7.5 7.5-3.9.6-6.9 3.6-7.5 7.5-.6-3.9-3.6-6.9-7.5-7.5 3.9-.6 6.9-3.6 7.5-7.5z"
          // a white star disappears on bright accent colors such as yellow
          fill={getLuminance(theme.colorPrimary) > 0.5 ? '#000' : '#fff'}
        />
      </svg>
      <span style={{ fontSize: Math.round(size * 0.56), fontWeight: 700, letterSpacing: -0.3 }}>
        Forge <span style={{ color: theme.colorPrimary }}>Neo</span>
      </span>
    </Flexbox>
  );
});

export default Logo;
