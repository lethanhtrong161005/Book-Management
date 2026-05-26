import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, theme, App as AntApp } from 'antd';
import { CartProvider } from './store/cartStore';
import App from './App';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30_000,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ConfigProvider
          theme={{
            algorithm: theme.darkAlgorithm,
            token: {
              colorPrimary: '#e94560',
              colorBgContainer: '#1a1a2e',
              colorBgElevated: '#1e1e2e',
              colorBgLayout: '#0a0a1a',
              colorBorder: 'rgba(255,255,255,0.08)',
              colorText: 'rgba(255,255,255,0.85)',
              colorTextSecondary: 'rgba(255,255,255,0.45)',
              borderRadius: 8,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            },
            components: {
              Table: {
                headerBg: 'rgba(233,69,96,0.08)',
                rowHoverBg: 'rgba(233,69,96,0.04)',
                borderColor: 'rgba(255,255,255,0.06)',
              },
              Card: {
                colorBgContainer: '#1e1e2e',
              },
              Steps: {
                colorPrimary: '#e94560',
              },
              Input: {
                colorBgContainer: 'rgba(255,255,255,0.04)',
                activeBorderColor: '#e94560',
                hoverBorderColor: '#e94560',
              },
              InputNumber: {
                colorBgContainer: 'rgba(255,255,255,0.04)',
                activeBorderColor: '#e94560',
              },
            },
          }}
        >
          <AntApp>
            <CartProvider>
              <App />
            </CartProvider>
          </AntApp>
        </ConfigProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
