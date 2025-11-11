// import React from 'react';
// import { Layout, Menu } from 'antd';
// import { useNavigate, useLocation } from 'react-router-dom';
// import {
//   DashboardOutlined, TeamOutlined, UserOutlined, SolutionOutlined, ReadOutlined,
//   GroupOutlined, BookOutlined, DollarOutlined, SettingOutlined, LogoutOutlined
// } from '@ant-design/icons';
// import Cookies from 'js-cookie';

// const { Sider } = Layout;

// interface SidebarProps {
//   collapsed: boolean;
// }

// const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Sidebar menyu elementlari
//   const menuItems = [
//     { key: '/', icon: <DashboardOutlined />, label: 'Asosiy' },
//     { key: '/managers', icon: <TeamOutlined />, label: 'Menagerlar' },
//     { key: '/admins', icon: <UserOutlined />, label: 'Adminlar' },
//     { key: '/teachers', icon: <SolutionOutlined />, label: 'Ustozlar' },
//     { key: '/students', icon: <ReadOutlined />, label: 'Studentlar' },
//     { key: '/groups', icon: <GroupOutlined />, label: 'Guruhlar' },
//     { key: '/courses', icon: <BookOutlined />, label: 'Kurslar' },
//     { key: '/payments', icon: <DollarOutlined />, label: 'Payment' },
//     { type: 'divider' },
//     { key: '/settings', icon: <SettingOutlined />, label: 'Sozlamalar' },
//     { key: '/profile', icon: <UserOutlined />, label: 'Profile' },
//     { key: '/logout', icon: <LogoutOutlined />, label: 'Chiqish' },
//   ];

//   // Menu item bosilganda ishlaydigan funksiya
//   const handleMenuClick = (key: string) => {
//     if (key === '/logout') {
//       Cookies.remove('token');
//       navigate('/login');
//     } else {
//       navigate(key);
//     }
//   };

//   return (
//     <Sider
//       trigger={null}
//       collapsible
//       collapsed={collapsed}
//       className="h-screen fixed left-0 top-0 bottom-0"
//       theme="dark"
//       width={250}
//     >
//       {/* Logo va nom */}
//       <div className="p-4 text-white text-center border-b border-gray-700">
//         <h1 className={`font-bold transition-all ${collapsed ? 'text-lg' : 'text-xl'}`}>
//           {collapsed ? 'CRM' : 'Admin CRM'}
//         </h1>
//       </div>

//       {/* Sidebar menyu */}
//       <Menu
//         theme="dark"
//         mode="inline"
//         selectedKeys={[location.pathname]}
//         // items={menuItems}
//         className="mt-4"
//         onClick={({ key }) => handleMenuClick(key)}
//       />
//     </Sider>
//   );
// };

// export default Sidebar;



import React from 'react';
import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined, TeamOutlined, UserOutlined, SolutionOutlined, ReadOutlined,
  GroupOutlined, BookOutlined, DollarOutlined, SettingOutlined, LogoutOutlined
} from '@ant-design/icons';
import Cookies from 'js-cookie';
import type { MenuProps } from 'antd';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Sidebar menyu elementlari
  const menuItems: MenuProps['items'] = [
    { key: '/', icon: <DashboardOutlined />, label: 'Asosiy' },
    { key: '/managers', icon: <TeamOutlined />, label: 'Menagerlar' },
    { key: '/admins', icon: <UserOutlined />, label: 'Adminlar' },
    { key: '/teachers', icon: <SolutionOutlined />, label: 'Ustozlar' },
    { key: '/students', icon: <ReadOutlined />, label: 'Studentlar' },
    { key: '/groups', icon: <GroupOutlined />, label: 'Guruhlar' },
    { key: '/courses', icon: <BookOutlined />, label: 'Kurslar' },
    { key: '/payments', icon: <DollarOutlined />, label: 'Payment' },
    { type: 'divider' },
    { key: '/settings', icon: <SettingOutlined />, label: 'Sozlamalar' },
    { key: '/profile', icon: <UserOutlined />, label: 'Profile' },
    { key: '/logout', icon: <LogoutOutlined />, label: 'Chiqish' },
  ];

  // Menu item bosilganda ishlaydigan funksiya
  const handleMenuClick = (key: string) => {
    if (key === '/logout') {
      Cookies.remove('token');
      navigate('/login');
    } else {
      navigate(key);
    }
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      className="h-screen fixed left-0 top-0 bottom-0"
      theme="dark"
      width={250}
    >
      {/* Logo va nom */}
      <div className="p-4 text-white text-center border-b border-gray-700">
        <h1 className={`font-bold transition-all ${collapsed ? 'text-lg' : 'text-xl'}`}>
          {collapsed ? 'CRM' : 'Admin CRM'}
        </h1>
      </div>

      {/* Sidebar menyu */}
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        className="mt-4"
        onClick={({ key }) => handleMenuClick(key)}
      />
    </Sider>
  );
};

export default Sidebar;
