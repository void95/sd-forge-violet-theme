import type { SelectProps } from 'antd';

import type { NeutralColor, PrimaryColor } from '@/features/Setting/data';
import { DEFAULT_LOCALE_OPTIONS, DEFAULT_VERSION } from '@/store/api';
import type { I18n } from '@/types';

export type PanelPosition = 'left' | 'right' | 'top' | 'bottom';

export interface WebuiSetting {
  confirmPageUnload: boolean;
  enableExtraNetworkSidebar: boolean;
  enableHighlight: boolean;
  enableImageInfo: boolean;
  enableSidebar: boolean;
  extraNetworkCardSize: number;
  extraNetworkFixedMode: 'fixed' | 'float';
  extraNetworkSidebarHeight: number;
  extraNetworkSidebarPosition: PanelPosition;
  extraNetworkSidebarExpand: boolean;
  extraNetworkSidebarWidth: number;
  i18n: I18n;
  layoutSplitPreview: boolean;
  logoCustomTitle: string | undefined;
  logoCustomUrl: string | undefined;
  logoType: 'lobe' | 'custom';
  neutralColor: NeutralColor | undefined;
  primaryColor: PrimaryColor | undefined;
  promptTextareaType: 'scroll' | 'resizable';
  sidebarExpand: boolean;
  sidebarFixedMode: 'fixed' | 'float';
  sidebarPosition: PanelPosition;
  sidebarWidth: number;
  svgIcon: boolean;
}

export type WebuiSettingKeys = keyof WebuiSetting;

export const DEFAULT_SETTING: WebuiSetting = {
  confirmPageUnload: false,
  enableExtraNetworkSidebar: true,
  enableHighlight: false,
  enableImageInfo: true,
  enableSidebar: true,
  extraNetworkCardSize: 86,
  extraNetworkFixedMode: 'fixed',
  extraNetworkSidebarHeight: 380,
  extraNetworkSidebarPosition: 'right',
  extraNetworkSidebarExpand: true,
  extraNetworkSidebarWidth: 340,
  i18n: 'en_US',
  layoutSplitPreview: false,
  logoCustomTitle: '',
  logoCustomUrl: '',
  logoType: 'lobe',
  neutralColor: undefined,
  primaryColor: undefined,
  promptTextareaType: 'resizable',
  sidebarExpand: true,
  sidebarFixedMode: 'fixed',
  sidebarPosition: 'left',
  sidebarWidth: 280,
  svgIcon: true,
};

export interface StroeState {
  currentTab: string;
  /** the generate tab the JSON Builder is open on, empty = closed */
  jsonBuilderTab: string;
  latestVersion: string;
  loading: boolean;
  localeOptions: SelectProps['options'];
  setting: WebuiSetting;
  themeMode: 'light' | 'dark';
  version: string;
}

export const initialState: StroeState = {
  currentTab: 'tab_txt2img',
  jsonBuilderTab: '',
  latestVersion: DEFAULT_VERSION,
  loading: true,
  localeOptions: DEFAULT_LOCALE_OPTIONS,
  setting: DEFAULT_SETTING,
  themeMode: 'dark',
  version: DEFAULT_VERSION,
};
