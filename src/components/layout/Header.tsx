import React from 'react';
import { Layout, Button, Avatar, Dropdown, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  BellOutlined
} from '@ant-design/icons';
import Cookies from 'js-cookie';
import type { MenuProps } from 'antd';

const { Header } = Layout;

interface AppHeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Sozlamalar',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Chiqish',
      onClick: () => {
        Cookies.remove('token');
        navigate('/login');
      },
    },
  ];

  return (
    <Header className="bg-white shadow-sm flex items-center justify-between px-6" style={{ padding: '0 24px' }}>
      <div className="flex items-center">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          className="text-lg w-12 h-12 flex items-center justify-center"
        />
        <span className="text-xl font-semibold ml-4 text-gray-800">CRM Dashboard</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button 
          type="text" 
          icon={<BellOutlined />} 
          className="flex items-center justify-center w-10 h-10"
        />
        
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
          <div className="flex items-center cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
            <Avatar 
              icon={<UserOutlined />} 
              className="mr-2 bg-blue-500"
              size="default"
            />
            <Space direction="vertical" size={0}>
              <span className="text-sm font-medium text-gray-800">Admin User</span>
              <span className="text-xs text-gray-500">Super Admin</span>
            </Space>
          </div>
        </Dropdown>
      </div>
    </Header>
  );
};

export default AppHeader;