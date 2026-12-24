import { consola } from 'consola';
import { PropsWithChildren, Suspense, memo, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';

import pkg from '@/../package.json';
import { Loading } from '@/components';
import GlobalLayout from '@/layouts';
import { useAppStore } from '@/store';


const TITLE = 'Forge Neo';
const DESC = pkg.description;

export const Layout = memo<PropsWithChildren>(({ children }) => {
  const [loading, setLoading] = useState(true);
  const { setCurrentTab, onInit, storeLoading } = useAppStore((st) => ({
    onInit: st.onInit,
    setCurrentTab: st.setCurrentTab,
    storeLoading: st.loading,
  }));

  useEffect(() => {
    onInit();
    onUiLoaded(() => {
      setLoading(false);
      consola.success('🤯 Violet Theme loaded');
    });
    onUiTabChange(() => {
      setCurrentTab();
    });
  }, []);

  return (
    <Suspense fallback="loading...">
      {/* Forge Neo port: no favicons / manifest / social tags from CDNs, nothing leaves the PC */}
      <Helmet>
        <title>{TITLE}</title>
        <meta content={DESC} name="description" />
        <meta content="#000" media="(prefers-color-scheme: dark)" name="theme-color" />
        <meta content="#fff" media="(prefers-color-scheme: light)" name="theme-color" />
      </Helmet>
      <GlobalLayout>
        {storeLoading === false && loading === false ? children : <Loading />}
      </GlobalLayout>
    </Suspense>
  );
});

export default Layout;
