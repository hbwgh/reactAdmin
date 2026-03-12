import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import UserManagement from './pages/UserManagement';
import './App.css';

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <div className="App">
        <UserManagement />
      </div>
    </ConfigProvider>
  );
}

export default App;
