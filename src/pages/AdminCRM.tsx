import React, { useState } from 'react';
import './AdminCRM.css';

interface MenuItem {
  id: string;
  label: string;
  active: boolean;
}

const AdminCRM: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: 'asosiy', label: 'Asosiy', active: true },
    { id: 'menagerlar', label: 'Menagerlar', active: false },
    { id: 'adminlar', label: 'Adminlar', active: false },
    { id: 'ustozlar', label: 'Ustozlar', active: false },
    { id: 'studentlar', label: 'Studentlar', active: false },
    { id: 'guruhlar', label: 'Guruhlar', active: false },
    { id: 'kurslar', label: 'Kurslar', active: false },
    { id: 'payment', label: 'Payment', active: false },
  ]);

  const [otherItems, setOtherItems] = useState<MenuItem[]>([
    { id: 'sozlamalar', label: 'Sozlamalar', active: false },
    { id: 'profile', label: 'Profile', active: false },
    { id: 'chiqish', label: 'Chiqish', active: false },
  ]);

  const handleMenuClick = (id: string) => {
    const updatedMenuItems = menuItems.map(item => ({
      ...item,
      active: item.id === id
    }));
    setMenuItems(updatedMenuItems);
    
    const updatedOtherItems = otherItems.map(item => ({
      ...item,
      active: false
    }));
    setOtherItems(updatedOtherItems);
  };

  const handleOtherClick = (id: string) => {
    const updatedOtherItems = otherItems.map(item => ({
      ...item,
      active: item.id === id
    }));
    setOtherItems(updatedOtherItems);
    
    const updatedMenuItems = menuItems.map(item => ({
      ...item,
      active: false
    }));
    setMenuItems(updatedMenuItems);
  };

  return (
    <div className="admin-crm">
      <div className="sidebar">
        <div className="logo">
          <h1>Admin CRM</h1>
        </div>
        
        <div className="menu-section">
          <h2>Menu</h2>
          <ul>
            {menuItems.map(item => (
              <li 
                key={item.id} 
                className={item.active ? 'active' : ''}
                onClick={() => handleMenuClick(item.id)}
              >
                <span className={`checkbox ${item.active ? 'checked' : ''}`}>
                  {item.active ? '✓' : ''}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="menu-section">
          <h2>Boshgalar</h2>
          <ul>
            {otherItems.map(item => (
              <li 
                key={item.id} 
                className={item.active ? 'active' : ''}
                onClick={() => handleOtherClick(item.id)}
              >
                <span className={`checkbox ${item.active ? 'checked' : ''}`}>
                  {item.active ? '✓' : ''}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="main-content">
        <div className="content-header">
          <h2>Asosiy</h2>
          <h1>Dashboard</h1>
        </div>
        
        <div className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Jami Foydalanuvchilar</h3>
              <p className="stat-number">1,248</p>
            </div>
            <div className="stat-card">
              <h3>Aktiv Kurslar</h3>
              <p className="stat-number">24</p>
            </div>
            <div className="stat-card">
              <h3>Faol O'quvchilar</h3>
              <p className="stat-number">892</p>
            </div>
            <div className="stat-card">
              <h3>Oylik Daromad</h3>
              <p className="stat-number">12,450,000 UZS</p>
            </div>
          </div>
          
          <div className="recent-activities">
            <h3>So'nggi Faoliyatlar</h3>
            <ul>
              <li>Yangi o'quvchi qo'shildi - Azizbek</li>
              <li>To'lov qabul qilindi - 1,200,000 UZS</li>
              <li>Yangi guruh ochildi - Frontend 15</li>
              <li>Dars rejasi yangilandi</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCRM;


// import React, { useState } from 'react';
// import './AdminCRM.css';

// interface MenuItem {
//   id: string;
//   label: string;
//   active: boolean;
// }

// const AdminCRM: React.FC = () => {
//   const [menuItems, setMenuItems] = useState<MenuItem[]>([
//     { id: 'asosiy', label: 'Asosiy', active: true },
//     { id: 'menagerlar', label: 'Menagerlar', active: false },
//     { id: 'adminlar', label: 'Adminlar', active: false },
//     { id: 'ustozlar', label: 'Ustozlar', active: false },
//     { id: 'studentlar', label: 'Studentlar', active: false },
//     { id: 'guruhlar', label: 'Guruhlar', active: false },
//     { id: 'kurslar', label: 'Kurslar', active: false },
//     { id: 'payment', label: 'Payment', active: false },
//   ]);

//   const [otherItems, setOtherItems] = useState<MenuItem[]>([
//     { id: 'sozlamalar', label: 'Sozlamalar', active: false },
//     { id: 'profile', label: 'Profile', active: false },
//     { id: 'chiqish', label: 'Chiqish', active: false },
//   ]);

//   const handleMenuClick = (id: string) => {
//     const updatedMenuItems = menuItems.map(item => ({
//       ...item,
//       active: item.id === id
//     }));
//     setMenuItems(updatedMenuItems);
    
//     const updatedOtherItems = otherItems.map(item => ({
//       ...item,
//       active: false
//     }));
//     setOtherItems(updatedOtherItems);
//   };

//   const handleOtherClick = (id: string) => {
//     const updatedOtherItems = otherItems.map(item => ({
//       ...item,
//       active: item.id === id
//     }));
//     setOtherItems(updatedOtherItems);
    
//     const updatedMenuItems = menuItems.map(item => ({
//       ...item,
//       active: false
//     }));
//     setMenuItems(updatedMenuItems);
//   };

//   // Get active menu item
//   const activeMenuItem = menuItems.find(item => item.active) || otherItems.find(item => item.active);
//   const activeMenuId = activeMenuItem ? activeMenuItem.id : 'asosiy';

//   // Dashboard component
//   const Dashboard = () => {
//     // This would be your actual data fetching logic
//     // const { data } = useQueryHandler({
//     //   url: "api/staff/all-admins",
//     //   pathname: "managers",
//     //   params: {
//     //     search: "",
//     //     status: "ishdan bo'shatilgan",
//     //   },
//     // });
    
//     // For now, using mock data
//     const data = { 
//       managers: [
//         { id: 1, name: 'Manager 1', status: 'active' },
//         { id: 2, name: 'Manager 2', status: 'inactive' }
//       ] 
//     };
    
//     console.log(data);

//     return (
//       <div className="dashboard-content">
//         <div className="stats-grid">
//           <div className="stat-card">
//             <h3>Jami Foydalanuvchilar</h3>
//             <p className="stat-number">1,248</p>
//           </div>
//           <div className="stat-card">
//             <h3>Aktiv Kurslar</h3>
//             <p className="stat-number">24</p>
//           </div>
//           <div className="stat-card">
//             <h3>Faol O'quvchilar</h3>
//             <p className="stat-number">892</p>
//           </div>
//           <div className="stat-card">
//             <h3>Oylik Daromad</h3>
//             <p className="stat-number">12,450,000 UZS</p>
//           </div>
//         </div>
        
//         <div className="recent-activities">
//           <h3>So'nggi Faoliyatlar</h3>
//           <ul>
//             <li>Yangi o'quvchi qo'shildi - Azizbek</li>
//             <li>To'lov qabul qilindi - 1,200,000 UZS</li>
//             <li>Yangi guruh ochildi - Frontend 15</li>
//             <li>Dars rejasi yangilandi</li>
//           </ul>
//         </div>
//       </div>
//     );
//   };

//   // Render content based on active menu
//   const renderContent = () => {
//     switch(activeMenuId) {
//       case 'asosiy':
//         return <Dashboard />;
//       case 'menagerlar':
//         return (
//           <div className="content-section">
//             <h2>Menagerlar boshqaruvi</h2>
//             <p>Bu yerda menagerlar ro'yxati va ularni boshqarish imkoniyatlari bo'ladi.</p>
//             {/* Add your managers table/component here */}
//           </div>
//         );
//       case 'adminlar':
//         return (
//           <div className="content-section">
//             <h2>Adminlar boshqaruvi</h2>
//             <p>Bu yerda adminlar ro'yxati va ularni boshqarish imkoniyatlari bo'ladi.</p>
//             {/* Add your admins table/component here */}
//           </div>
//         );
//       case 'studentlar':
//         return (
//           <div className="content-section">
//             <h2>Studentlar boshqaruvi</h2>
//             <p>Bu yerda studentlar ro'yxati va ularni boshqarish imkoniyatlari bo'ladi.</p>
//             {/* Add your students table/component here */}
//           </div>
//         );
//       default:
//         return <Dashboard />;
//     }
//   };

//   return (
//     <div className="admin-crm">
//       <div className="sidebar">
//         <div className="logo">
//           <h1>Admin CRM</h1>
//         </div>
        
//         <div className="menu-section">
//           <h2>Menu</h2>
//           <ul>
//             {menuItems.map(item => (
//               <li 
//                 key={item.id} 
//                 className={item.active ? 'active' : ''}
//                 onClick={() => handleMenuClick(item.id)}
//               >
//                 <span className={`checkbox ${item.active ? 'checked' : ''}`}>
//                   {item.active ? '✓' : ''}
//                 </span>
//                 {item.label}
//               </li>
//             ))}
//           </ul>
//         </div>
        
//         <div className="menu-section">
//           <h2>Boshgalar</h2>
//           <ul>
//             {otherItems.map(item => (
//               <li 
//                 key={item.id} 
//                 className={item.active ? 'active' : ''}
//                 onClick={() => handleOtherClick(item.id)}
//               >
//                 <span className={`checkbox ${item.active ? 'checked' : ''}`}>
//                   {item.active ? '✓' : ''}
//                 </span>
//                 {item.label}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <div className="content-header">
//           <h2>{activeMenuItem?.label || 'Asosiy'}</h2>
//           <h1>Dashboard</h1>
//         </div>
        
//         {renderContent()}
//       </div>
//     </div>
//   );
// };

// export default AdminCRM;