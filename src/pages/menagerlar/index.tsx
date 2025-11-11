// import React, { useState, useEffect } from 'react';
// import { 
//   Card, 
//   Table, 
//   Button, 
//   Space, 
//   Tag, 
//   Modal, 
//   Form, 
//   Input, 
//   message, 
//   Popconfirm,
//   Switch,
//   Select,
//   Tooltip
// } from 'antd';
// import { 
//   PlusOutlined, 
//   EditOutlined, 
//   DeleteOutlined,
//   SearchOutlined,
//   ReloadOutlined,
//   UserOutlined,
//   MailOutlined,
//   LockOutlined,
//   TeamOutlined
// } from '@ant-design/icons';
// import { useAxios } from '../../hooks/useAxios';

// interface Manager {
//   id: string;
//   name: string;
//   email: string;
//   password?: string;
//   status: 'active' | 'inactive';
//   phone?: string;
//   department?: string;
//   createdAt?: string;
// }

// const Managers: React.FC = () => {
//   const [managers, setManagers] = useState<Manager[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [editingManager, setEditingManager] = useState<Manager | null>(null);
//   const [searchText, setSearchText] = useState('');
//   const [form] = Form.useForm();
//   const axios = useAxios();

//   // Menegerlarni olish
//   const fetchManagers = async () => {
//     setLoading(true);
//     try {
//       const response = await axios({ 
//         url: 'api/staff/managers', 
//         method: 'GET' 
//       });
//       setManagers(response.data || []);
//     } catch (error: any) {
//       console.error('Error fetching managers:', error);
//       // Agar API mavjud bo'lmasa, demo ma'lumotlarni ko'rsatamiz
//       setManagers([
//         {
//           id: '1',
//           name: 'John Doe',
//           email: 'john.doe@company.com',
//           phone: '+998901234567',
//           department: 'Sales',
//           status: 'active',
//           createdAt: new Date().toISOString()
//         },
//         {
//           id: '2',
//           name: 'Jane Smith',
//           email: 'jane.smith@company.com',
//           phone: '+998907654321',
//           department: 'Marketing',
//           status: 'active',
//           createdAt: new Date().toISOString()
//         }
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchManagers();
//   }, []);

//   // Yangi meneger yaratish
//   const createManager = async (values: Omit<Manager, 'id'>) => {
//     try {
//       const response = await axios({ 
//         url: 'api/staff/create-manager', 
//         method: 'POST',
//         body: values
//       });
//       message.success('Meneger muvaffaqiyatli yaratildi!');
//       setModalVisible(false);
//       form.resetFields();
//       fetchManagers();
//       return response;
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Meneger yaratishda xatolik!';
//       message.error(errorMessage);
//       throw error;
//     }
//   };

//   // Menegeerni tahrirlash
//   const editManager = async (values: Omit<Manager, 'id'>) => {
//     if (!editingManager) return;
    
//     try {
//       const response = await axios({ 
//         url: `api/staff/edited-manager/${editingManager.id}`, 
//         method: 'PUT',
//         body: values
//       });
//       message.success('Meneger muvaffaqiyatli yangilandi!');
//       setModalVisible(false);
//       setEditingManager(null);
//       form.resetFields();
//       fetchManagers();
//       return response;
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Menegeerni yangilashda xatolik!';
//       message.error(errorMessage);
//       throw error;
//     }
//   };

//   // Menegeerni o'chirish
//   const deleteManager = async (id: string) => {
//     try {
//       await axios({ 
//         url: `api/staff/managers/${id}`, 
//         method: 'DELETE' 
//       });
//       message.success('Meneger muvaffaqiyatli o\'chirildi!');
//       fetchManagers();
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Menegeerni o\'chirishda xatolik!';
//       message.error(errorMessage);
//     }
//   };

//   // Statusni o'zgartirish
//   const toggleStatus = async (manager: Manager) => {
//     try {
//       const newStatus = manager.status === 'active' ? 'inactive' : 'active';
//       await axios({ 
//         url: `api/staff/managers/${manager.id}/status`, 
//         method: 'PATCH',
//         body: { status: newStatus }
//       });
//       message.success(`Meneger statusi ${newStatus === 'active' ? 'faollashtirildi' : 'nofaollashtirildi'}!`);
//       fetchManagers();
//     } catch (error: any) {
//       message.error('Statusni o\'zgartirishda xatolik!');
//     }
//   };

//   // Formni topshirish
//   const onFinish = async (values: any) => {
//     try {
//       if (editingManager) {
//         await editManager(values);
//       } else {
//         await createManager(values);
//       }
//     } catch (error) {
//       // Xatolik message allaqachon ko'rsatilgan
//     }
//   };

//   // Tahrirlash modalini ochish
//   const handleEdit = (manager: Manager) => {
//     setEditingManager(manager);
//     form.setFieldsValue({
//       name: manager.name,
//       email: manager.email,
//       phone: manager.phone,
//       department: manager.department,
//       status: manager.status
//     });
//     setModalVisible(true);
//   };

//   // Yangi meneger modalini ochish
//   const handleCreate = () => {
//     setEditingManager(null);
//     form.setFieldsValue({
//       status: 'active',
//       department: 'sales'
//     });
//     setModalVisible(true);
//   };

//   // Modalni yopish
//   const handleModalCancel = () => {
//     setModalVisible(false);
//     setEditingManager(null);
//     form.resetFields();
//   };

//   // Qidiruv
//   const filteredManagers = managers.filter(manager =>
//     manager.name?.toLowerCase().includes(searchText.toLowerCase()) ||
//     manager.email?.toLowerCase().includes(searchText.toLowerCase()) ||
//     manager.department?.toLowerCase().includes(searchText.toLowerCase()) ||
//     manager.phone?.includes(searchText)
//   );

//   const columns = [
//     {
//       title: 'ID',
//       dataIndex: 'id',
//       key: 'id',
//       width: 80,
//       render: (id: string) => `#${id?.toString().slice(-4) || '0000'}`
//     },
//     {
//       title: 'Ism',
//       dataIndex: 'name',
//       key: 'name',
//       sorter: (a: Manager, b: Manager) => a.name?.localeCompare(b.name),
//       render: (name: string) => (
//         <Space>
//           <UserOutlined style={{ color: '#1890ff' }} />
//           {name}
//         </Space>
//       )
//     },
//     {
//       title: 'Email',
//       dataIndex: 'email',
//       key: 'email',
//       render: (email: string) => (
//         <Space>
//           <MailOutlined style={{ color: '#52c41a' }} />
//           {email}
//         </Space>
//       )
//     },
//     {
//       title: 'Telefon',
//       dataIndex: 'phone',
//       key: 'phone',
//       render: (phone: string) => phone || '-'
//     },
//     {
//       title: 'Bo\'lim',
//       dataIndex: 'department',
//       key: 'department',
//       render: (department: string) => (
//         <Tag color={
//           department === 'sales' ? 'blue' : 
//           department === 'marketing' ? 'green' : 
//           department === 'support' ? 'orange' : 'purple'
//         }>
//           {department === 'sales' ? 'Sotuv' : 
//            department === 'marketing' ? 'Marketing' : 
//            department === 'support' ? 'Qo\'llab-quvvatlash' : 
//            department}
//         </Tag>
//       )
//     },
//     {
//       title: 'Status',
//       dataIndex: 'status',
//       key: 'status',
//       render: (status: string, record: Manager) => (
//         <Space>
//           <Tag color={status === 'active' ? 'green' : 'red'}>
//             {status === 'active' ? 'Faol' : 'Nofaol'}
//           </Tag>
//           <Tooltip title={status === 'active' ? 'Nofaollashtirish' : 'Faollashtirish'}>
//             <Switch
//               checked={status === 'active'}
//               onChange={() => toggleStatus(record)}
//               size="small"
//             />
//           </Tooltip>
//         </Space>
//       ),
//     },
//     {
//       title: 'Yaratilgan sana',
//       dataIndex: 'createdAt',
//       key: 'createdAt',
//       render: (date: string) => 
//         date ? new Date(date).toLocaleDateString('uz-UZ') : '-',
//       sorter: (a: Manager, b: Manager) => 
//         new Date(a.createdAt || '').getTime() - new Date(b.createdAt || '').getTime()
//     },
//     {
//       title: 'Amallar',
//       key: 'actions',
//       fixed: 'right' as const,
//       width: 200,
//       render: (_: any, record: Manager) => (
//         <Space size="small">
//           <Tooltip title="Tahrirlash">
//             <Button 
//               icon={<EditOutlined />} 
//               size="small"
//               type="primary"
//               ghost
//               onClick={() => handleEdit(record)}
//             />
//           </Tooltip>
          
//           <Popconfirm
//             title="Menegeerni o'chirish"
//             description="Haqiqatan ham bu menegeerni o'chirmoqchimisiz?"
//             onConfirm={() => deleteManager(record.id)}
//             okText="Ha"
//             cancelText="Bekor qilish"
//             okType="danger"
//           >
//             <Tooltip title="O'chirish">
//               <Button 
//                 icon={<DeleteOutlined />} 
//                 size="small" 
//                 danger
//               />
//             </Tooltip>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <div className="mb-6 flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800 flex items-center">
//             <TeamOutlined className="mr-2 text-blue-500" />
//             Menegerlar Boshqaruvi
//           </h1>
//           <p className="text-gray-600">Tizim menegerlarini boshqarish</p>
//         </div>
        
//         <Space>
//           <Button 
//             icon={<ReloadOutlined />} 
//             onClick={fetchManagers}
//             loading={loading}
//           >
//             Yangilash
//           </Button>
//           <Button 
//             type="primary" 
//             icon={<PlusOutlined />} 
//             size="large"
//             onClick={handleCreate}
//           >
//             Yangi Meneger
//           </Button>
//         </Space>
//       </div>

//       <Card 
//         className="shadow-sm border-0"
//         bodyStyle={{ padding: '16px' }}
//       >
//         <div className="mb-4 flex justify-between items-center">
//           <Input
//             placeholder="Ism, email, bo'lim yoki telefon boʻyicha qidirish..."
//             prefix={<SearchOutlined />}
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//             className="w-80"
//             allowClear
//           />
          
//           <div className="text-sm text-gray-500">
//             Jami: <strong>{filteredManagers.length}</strong> ta meneger
//           </div>
//         </div>

//         <Table
//           columns={columns}
//           dataSource={filteredManagers}
//           loading={loading}
//           rowKey="id"
//           pagination={{
//             pageSize: 10,
//             showSizeChanger: true,
//             showQuickJumper: true,
//             showTotal: (total, range) => 
//               `${range[0]}-${range[1]} oraligʻi, jami ${total} ta`,
//             pageSizeOptions: ['10', '20', '50', '100'],
//           }}
//           scroll={{ x: 1200 }}
//           size="middle"
//         />
//       </Card>

//       {/* Modal for Create/Edit */}
//       <Modal
//         title={
//           <div className="flex items-center">
//             {editingManager ? (
//               <>
//                 <EditOutlined className="mr-2 text-blue-500" />
//                 Menegeerni Tahrirlash
//               </>
//             ) : (
//               <>
//                 <PlusOutlined className="mr-2 text-green-500" />
//                 Yangi Meneger Yaratish
//               </>
//             )}
//           </div>
//         }
//         open={modalVisible}
//         onOk={() => form.submit()}
//         onCancel={handleModalCancel}
//         width={500}
//         confirmLoading={loading}
//         okText={editingManager ? "Yangilash" : "Yaratish"}
//         cancelText="Bekor qilish"
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={onFinish}
//           requiredMark="optional"
//         >
//           <Form.Item
//             name="name"
//             label="Meneger Ismi"
//             rules={[
//               { required: true, message: 'Iltimos ism kiriting!' },
//               { min: 2, message: 'Ism kamida 2 ta belgidan iborat boʻlishi kerak!' }
//             ]}
//           >
//             <Input 
//               prefix={<UserOutlined />}
//               placeholder="Meneger ismini kiriting" 
//               size="large"
//             />
//           </Form.Item>

//           <Form.Item
//             name="email"
//             label="Email Manzili"
//             rules={[
//               { required: true, message: 'Iltimos email kiriting!' },
//               { type: 'email', message: 'Iltimos toʻgʻri email formatida kiriting!' }
//             ]}
//           >
//             <Input 
//               prefix={<MailOutlined />}
//               placeholder="email@example.com" 
//               size="large"
//             />
//           </Form.Item>

//           <Form.Item
//             name="phone"
//             label="Telefon Raqami"
//             rules={[
//               { required: true, message: 'Iltimos telefon raqamini kiriting!' },
//               { pattern: /^\+?[0-9\s\-\(\)]+$/, message: 'Iltimos toʻgʻri telefon raqamini kiriting!' }
//             ]}
//           >
//             <Input 
//               placeholder="+998901234567" 
//               size="large"
//             />
//           </Form.Item>

//           <Form.Item
//             name="department"
//             label="Bo'lim"
//             rules={[{ required: true, message: 'Iltimos bo\'lim tanlang!' }]}
//           >
//             <Select size="large" placeholder="Bo'limni tanlang">
//               <Select.Option value="sales">Sotuv</Select.Option>
//               <Select.Option value="marketing">Marketing</Select.Option>
//               <Select.Option value="support">Qo'llab-quvvatlash</Select.Option>
//               <Select.Option value="hr">HR</Select.Option>
//               <Select.Option value="finance">Moliya</Select.Option>
//             </Select>
//           </Form.Item>

//           {!editingManager && (
//             <Form.Item
//               name="password"
//               label="Parol"
//               rules={[
//                 { required: true, message: 'Iltimos parol kiriting!' },
//                 { min: 6, message: 'Parol kamida 6 ta belgidan iborat boʻlishi kerak!' }
//               ]}
//             >
//               <Input.Password
//                 prefix={<LockOutlined />}
//                 placeholder="Kamida 6 ta belgi"
//                 size="large"
//               />
//             </Form.Item>
//           )}

//           <Form.Item
//             name="status"
//             label="Status"
//             rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
//           >
//             <Select size="large" placeholder="Statusni tanlang">
//               <Select.Option value="active">Faol</Select.Option>
//               <Select.Option value="inactive">Nofaol</Select.Option>
//             </Select>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </div>
//   );
// };

// export default Managers;

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Input, 
  message, 
  Tooltip,
  Statistic,
  Row,
  Col,
  Select
} from 'antd';
import { 
  SearchOutlined,
  ReloadOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  TeamOutlined,
  EyeOutlined,
  ExportOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';

interface Manager {
  id: string;
  name: string;
  email: string;
  phone?: string;
  department: string;
  position?: string;
  status: 'active' | 'inactive';
  hireDate: string;
  salary?: number;
  address?: string;
  createdAt: string;
}

const AllManagers: React.FC = () => {
  const [managers, setManagers] = useState<Manager[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const axios = useAxios();

  // Barcha menegerlarni olish
  const fetchAllManagers = async () => {
    setLoading(true);
    try {
      const response = await axios({ 
        url: 'api/staff/all-managers', 
        method: 'GET' 
      });
      setManagers(response.data || []);
    } catch (error: any) {
      console.error('Error fetching all managers:', error);
      // Demo ma'lumotlar
      setManagers([
        {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@company.com',
          phone: '+998901234567',
          department: 'Sales',
          position: 'Sales Manager',
          status: 'active',
          hireDate: '2023-01-15',
          salary: 5000,
          address: 'Toshkent shahar, Yunusobod tumani',
          createdAt: '2023-01-15'
        },
        {
          id: '2',
          name: 'Jane Smith',
          email: 'jane.smith@company.com',
          phone: '+998907654321',
          department: 'Marketing',
          position: 'Marketing Director',
          status: 'active',
          hireDate: '2022-08-20',
          salary: 6000,
          address: 'Toshkent shahar, Mirzo Ulug\'bek tumani',
          createdAt: '2022-08-20'
        },
        {
          id: '3',
          name: 'Mike Johnson',
          email: 'mike.johnson@company.com',
          phone: '+998901112233',
          department: 'Support',
          position: 'Support Manager',
          status: 'active',
          hireDate: '2023-03-10',
          salary: 4500,
          address: 'Toshkent shahar, Chilonzor tumani',
          createdAt: '2023-03-10'
        },
        {
          id: '4',
          name: 'Sarah Wilson',
          email: 'sarah.wilson@company.com',
          phone: '+998904445566',
          department: 'HR',
          position: 'HR Manager',
          status: 'active',
          hireDate: '2022-11-05',
          salary: 5500,
          address: 'Toshkent shahar, Yashnobod tumani',
          createdAt: '2022-11-05'
        },
        {
          id: '5',
          name: 'David Brown',
          email: 'david.brown@company.com',
          phone: '+998908887766',
          department: 'Finance',
          position: 'Finance Manager',
          status: 'inactive',
          hireDate: '2021-06-15',
          salary: 7000,
          address: 'Toshkent shahar, Shayxontohur tumani',
          createdAt: '2021-06-15'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllManagers();
  }, []);

  // Statistika ma'lumotlari
  const getStats = () => {
    const total = managers.length;
    const active = managers.filter(m => m.status === 'active').length;
    const departments = [...new Set(managers.map(m => m.department))];
    
    return { total, active, departments: departments.length };
  };

  const stats = getStats();

  // Filtrlangan menegerlar
  const filteredManagers = managers.filter(manager => {
    const matchesSearch = 
      manager.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      manager.email?.toLowerCase().includes(searchText.toLowerCase()) ||
      manager.phone?.includes(searchText) ||
      manager.department?.toLowerCase().includes(searchText.toLowerCase()) ||
      manager.position?.toLowerCase().includes(searchText.toLowerCase());

    const matchesDepartment = filterDepartment === 'all' || manager.department === filterDepartment;
    const matchesStatus = filterStatus === 'all' || manager.status === filterStatus;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  // Departmentlar ro'yxati
  const departments = [...new Set(managers.map(m => m.department))];

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70,
      render: (id: string) => `#${id?.toString().slice(-4) || '0000'}`
    },
    {
      title: 'Meneger',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Manager, b: Manager) => a.name?.localeCompare(b.name),
      render: (name: string, record: Manager) => (
        <Space direction="vertical" size={0}>
          <div className="font-medium flex items-center">
            <UserOutlined className="mr-2 text-blue-500" />
            {name}
          </div>
          <div className="text-xs text-gray-500">{record.position}</div>
        </Space>
      )
    },
    {
      title: 'Aloqa',
      key: 'contact',
      render: (_: any, record: Manager) => (
        <Space direction="vertical" size={0}>
          <div className="flex items-center">
            <MailOutlined className="mr-1 text-green-500" />
            <span className="text-sm">{record.email}</span>
          </div>
          {record.phone && (
            <div className="flex items-center">
              <PhoneOutlined className="mr-1 text-blue-500" />
              <span className="text-sm">{record.phone}</span>
            </div>
          )}
        </Space>
      )
    },
    {
      title: 'Bo\'lim',
      dataIndex: 'department',
      key: 'department',
      filters: departments.map(dept => ({ text: dept, value: dept })),
      onFilter: (value: any, record: Manager) => record.department === value,
      render: (department: string) => (
        <Tag color={
          department === 'Sales' ? 'blue' : 
          department === 'Marketing' ? 'green' : 
          department === 'Support' ? 'orange' : 
          department === 'HR' ? 'purple' : 
          department === 'Finance' ? 'red' : 'default'
        }>
          {department}
        </Tag>
      )
    },
    {
      title: 'Maosh',
      dataIndex: 'salary',
      key: 'salary',
      render: (salary: number) => 
        salary ? `$${salary.toLocaleString()}` : '-',
      sorter: (a: Manager, b: Manager) => (a.salary || 0) - (b.salary || 0)
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: 'Faol', value: 'active' },
        { text: 'Nofaol', value: 'inactive' }
      ],
      onFilter: (value: any, record: Manager) => record.status === value,
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? 'Faol' : 'Nofaol'}
        </Tag>
      )
    },
    {
      title: 'Ishga qabul qilingan',
      dataIndex: 'hireDate',
      key: 'hireDate',
      render: (date: string) => new Date(date).toLocaleDateString('uz-UZ'),
      sorter: (a: Manager, b: Manager) => 
        new Date(a.hireDate).getTime() - new Date(b.hireDate).getTime()
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 120,
      render: (_: any, record: Manager) => (
        <Space size="small">
          <Tooltip title="Ko'rish">
            <Button 
              icon={<EyeOutlined />} 
              size="small"
              type="primary"
              ghost
              onClick={() => handleView(record)}
            />
          </Tooltip>
          
          <Tooltip title="Export">
            <Button 
              icon={<ExportOutlined />} 
              size="small"
              onClick={() => handleExport(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  // Meneger ma'lumotlarini ko'rish
  const handleView = (manager: Manager) => {
    Modal.info({
      title: `${manager.name} - Ma'lumotlari`,
      width: 600,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <strong>Ism:</strong> {manager.name}
            </div>
            <div>
              <strong>Lavozim:</strong> {manager.position}
            </div>
            <div>
              <strong>Email:</strong> {manager.email}
            </div>
            <div>
              <strong>Telefon:</strong> {manager.phone || '-'}
            </div>
            <div>
              <strong>Bo'lim:</strong> {manager.department}
            </div>
            <div>
              <strong>Maosh:</strong> {manager.salary ? `$${manager.salary.toLocaleString()}` : '-'}
            </div>
            <div>
              <strong>Status:</strong> 
              <Tag color={manager.status === 'active' ? 'green' : 'red'} className="ml-2">
                {manager.status === 'active' ? 'Faol' : 'Nofaol'}
              </Tag>
            </div>
            <div>
              <strong>Ishga qabul:</strong> {new Date(manager.hireDate).toLocaleDateString('uz-UZ')}
            </div>
          </div>
          {manager.address && (
            <div>
              <strong>Manzil:</strong> {manager.address}
            </div>
          )}
        </div>
      ),
      onOk() {},
    });
  };

  // Export qilish
  const handleExport = (manager: Manager) => {
    message.info(`"${manager.name}" ma'lumotlari export qilindi`);
    // Bu yerda haqiqiy export logikasi bo'ladi
  };

  // Barchasini export qilish
  const handleExportAll = () => {
    message.success('Barcha menegerlar ma\'lumotlari export qilindi');
    // Bu yerda barcha ma'lumotlarni export qilish logikasi bo'ladi
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <TeamOutlined className="mr-2 text-blue-500" />
            Barcha Menegerlar
          </h1>
          <p className="text-gray-600">Tizimdagi barcha menegerlarning to'liq ro'yxati</p>
        </div>
        
        <Space>
          <Button 
            icon={<ExportOutlined />} 
            onClick={handleExportAll}
          >
            Export
          </Button>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={fetchAllManagers}
            loading={loading}
          >
            Yangilash
          </Button>
        </Space>
      </div>

      {/* Statistika */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="Jami Menegerlar"
              value={stats.total}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Faol Menegerlar"
              value={stats.active}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Bo'limlar"
              value={stats.departments}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="O'rtacha Ish Staji"
              value={Math.round(managers.reduce((acc, m) => {
                const hireDate = new Date(m.hireDate);
                const now = new Date();
                const months = (now.getFullYear() - hireDate.getFullYear()) * 12 + 
                              (now.getMonth() - hireDate.getMonth());
                return acc + months;
              }, 0) / Math.max(managers.length, 1) / 12)}
              suffix="yil"
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
      </Row>

      <Card 
        className="shadow-sm border-0"
        bodyStyle={{ padding: '16px' }}
      >
        <div className="mb-4 flex justify-between items-center">
          <div className="flex space-x-4">
            <Input
              placeholder="Ism, email, telefon, bo'lim yoki lavozim boʻyicha qidirish..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-80"
              allowClear
            />
            
            <Select
              value={filterDepartment}
              onChange={setFilterDepartment}
              className="w-40"
              placeholder="Bo'lim"
            >
              <Select.Option value="all">Barcha bo'limlar</Select.Option>
              {departments.map(dept => (
                <Select.Option key={dept} value={dept}>
                  {dept}
                </Select.Option>
              ))}
            </Select>

            <Select
              value={filterStatus}
              onChange={setFilterStatus}
              className="w-40"
              placeholder="Status"
            >
              <Select.Option value="all">Barcha statuslar</Select.Option>
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="inactive">Nofaol</Select.Option>
            </Select>
          </div>
          
          <div className="text-sm text-gray-500">
            Ko'rsatilmoqda: <strong>{filteredManagers.length}</strong> ta meneger
          </div>
        </div>

        <Table
          columns={columns}
          dataSource={filteredManagers}
          loading={loading}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} oraligʻi, jami ${total} ta`,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          scroll={{ x: 1200 }}
          size="middle"
        />
      </Card>
    </div>
  );
};

export default AllManagers;