'use client';

import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import type { ReactNode } from 'react';

export default function Providers({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <AntdRegistry>
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: '#e60012',
            colorInfo: '#1677ff',
            colorSuccess: '#2f8f46',
            colorWarning: '#d9822b',
            colorText: '#2b2b2b',
            colorTextSecondary: '#666666',
            colorBgLayout: '#f8f5f1',
            borderRadius: 8,
            fontFamily:
              'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif',
          },
          components: {
            Layout: {
              headerBg: '#ffffff',
              siderBg: '#fffaf5',
            },
            Menu: {
              itemBg: 'transparent',
              itemSelectedBg: '#fff0f0',
              itemSelectedColor: '#e60012',
              itemColor: '#4a403b',
              itemHoverColor: '#e60012',
              subMenuItemBg: 'transparent',
            },
            Card: {
              borderRadiusLG: 8,
            },
            Button: {
              primaryShadow: '0 8px 20px rgba(230, 0, 18, 0.24)',
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}
