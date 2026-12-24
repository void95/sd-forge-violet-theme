import { Tag, TagProps } from 'antd';
import { memo } from 'react';

import { GITHUB_REPO_URL } from '@/const/url';
import { useAppStore } from '@/store';

// Links to the source code (AGPL section 13). No upstream version check.
const VersionTag = memo<TagProps>((props) => {
  const version = useAppStore((st) => st.version);

  return (
    <a href={GITHUB_REPO_URL} rel="noreferrer" target="_blank" title="Source code (AGPL-3.0)">
      <Tag {...props} style={{ cursor: 'pointer', ...props.style }}>
        v{version}
      </Tag>
    </a>
  );
});

export default VersionTag;
