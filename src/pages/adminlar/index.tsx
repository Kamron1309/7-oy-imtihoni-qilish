import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  message, 
  Popconfirm,
  Switch,
  Select,
  Tooltip
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  UserOutlined,
  MailOutlined,
  LockOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';

interface Admin {
  id: string;
  name: string;
  email: string;
  password?: string;
  status: 'active' | 'inactive';
  phone?: string;
  department?: string;
  createdAt?: string;
}

const Admins: React.FC = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();
  const axios = useAxios();

  // Adminlarni olish
  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const response = await axios({ 
        url: 'api/staff/admins', 
        method: 'GET' 
      });
      setAdmins(response.data || []);
    } catch (error: any) {
      console.error('Error fetching admins:', error);
      // Agar API mavjud bo'lmasa, demo ma'lumotlarni ko'rsatamiz
      setAdmins([
        {
          id: '1',
          name: 'Super Admin',
          email: 'superadmin@crm.com',
          status: 'active',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Admin User',
          email: 'admin@crm.com',
          status: 'active',
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // Yangi admin yaratish
  const createAdmin = async (values: Omit<Admin, 'id'>) => {
    try {
      const response = await axios({ 
        url: 'api/staff/create-admin', 
        method: 'POST',
        body: values
      });
      message.success('Admin muvaffaqiyatli yaratildi!');
      setModalVisible(false);
      form.resetFields();
      fetchAdmins();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Admin yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Adminni tahrirlash
  const editAdmin = async (values: Omit<Admin, 'id'>) => {
    if (!editingAdmin) return;
    
    try {
      const response = await axios({ 
        url: `api/staff/edited-admin/${editingAdmin.id}`, 
        method: 'PUT',
        body: values
      });
      message.success('Admin muvaffaqiyatli yangilandi!');
      setModalVisible(false);
      setEditingAdmin(null);
      form.resetFields();
      fetchAdmins();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Adminni yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Adminni o'chirish
  const deleteAdmin = async (id: string) => {
    try {
      await axios({ 
        url: `api/staff/admins/${id}`, 
        method: 'DELETE' 
      });
      message.success('Admin muvaffaqiyatli o\'chirildi!');
      fetchAdmins();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Adminni o\'chirishda xatolik!';
      message.error(errorMessage);
    }
  };

  // Statusni o'zgartirish
  const toggleStatus = async (admin: Admin) => {
    try {
      const newStatus = admin.status === 'active' ? 'inactive' : 'active';
      await axios({ 
        url: `api/staff/admins/${admin.id}/status`, 
        method: 'PATCH',
        body: { status: newStatus }
      });
      message.success(`Admin statusi ${newStatus === 'active' ? 'faollashtirildi' : 'nofaollashtirildi'}!`);
      fetchAdmins();
    } catch (error: any) {
      message.error('Statusni o\'zgartirishda xatolik!');
    }
  };

  // Formni topshirish
  const onFinish = async (values: any) => {
    try {
      if (editingAdmin) {
        await editAdmin(values);
      } else {
        await createAdmin(values);
      }
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Tahrirlash modalini ochish
  const handleEdit = (admin: Admin) => {
    setEditingAdmin(admin);
    form.setFieldsValue({
      name: admin.name,
      email: admin.email,
      status: admin.status
    });
    setModalVisible(true);
  };

  // Yangi admin modalini ochish
  const handleCreate = () => {
    setEditingAdmin(null);
    form.setFieldsValue({
      status: 'active'
    });
    setModalVisible(true);
  };

  // Modalni yopish
  const handleModalCancel = () => {
    setModalVisible(false);
    setEditingAdmin(null);
    form.resetFields();
  };

  // Qidiruv
  const filteredAdmins = admins.filter(admin =>
    admin.name?.toLowerCase().includes(searchText.toLowerCase()) ||
    admin.email?.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id: string) => `#${id?.toString().slice(-4) || '0000'}`
    },
    {
      title: 'Ism',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Admin, b: Admin) => a.name?.localeCompare(b.name),
      render: (name: string) => (
        <Space>
          <UserOutlined style={{ color: '#1890ff' }} />
          {name}
        </Space>
      )
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (email: string) => (
        <Space>
          <MailOutlined style={{ color: '#52c41a' }} />
          {email}
        </Space>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: Admin) => (
        <Space>
          <Tag color={status === 'active' ? 'green' : 'red'}>
            {status === 'active' ? 'Faol' : 'Nofaol'}
          </Tag>
          <Tooltip title={status === 'active' ? 'Nofaollashtirish' : 'Faollashtirish'}>
            <Switch
              checked={status === 'active'}
              onChange={() => toggleStatus(record)}
              size="small"
            />
          </Tooltip>
        </Space>
      ),
    },
    {
      title: 'Yaratilgan sana',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => 
        date ? new Date(date).toLocaleDateString('uz-UZ') : '-',
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 200,
      render: (_: any, record: Admin) => (
        <Space size="small">
          <Tooltip title="Tahrirlash">
            <Button 
              icon={<EditOutlined />} 
              size="small"
              type="primary"
              ghost
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          
          <Popconfirm
            title="Adminni o'chirish"
            description="Haqiqatan ham bu adminni o'chirmoqchimisiz?"
            onConfirm={() => deleteAdmin(record.id)}
            okText="Ha"
            cancelText="Bekor qilish"
            okType="danger"
          >
            <Tooltip title="O'chirish">
              <Button 
                icon={<DeleteOutlined />} 
                size="small" 
                danger
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Adminlar</h1>
          <p className="text-gray-600">Barcha adminlar ro'yxati</p>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          size="large"
          onClick={handleCreate}
        >
          Yangi Admin
        </Button>
      </div>

      <Card className="shadow-sm border-0">
        <div className="mb-4 flex justify-between">
          <Input
            placeholder="Admin qidirish..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-64"
            allowClear
          />
          <Button onClick={fetchAdmins} loading={loading}>
            Yangilash
          </Button>
        </div>

        <Table
          columns={columns}
          dataSource={filteredAdmins}
          loading={loading}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} items`,
          }}
          scroll={{ x: 800 }}
        />
      </Card>

      {/* Modal for Create/Edit */}
      <Modal
        title={editingAdmin ? "Adminni Tahrirlash" : "Yangi Admin Yaratish"}
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={handleModalCancel}
        width={600}
        confirmLoading={loading}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ status: 'active' }}
        >
          <Form.Item
            name="name"
            label="Ism"
            rules={[
              { required: true, message: 'Iltimos ism kiriting!' },
              { min: 2, message: 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak!' }
            ]}
          >
            <Input placeholder="Admin ismini kiriting" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Iltimos email kiriting!' },
              { type: 'email', message: 'Iltimos to\'g\'ri email formatida kiriting!' }
            ]}
          >
            <Input placeholder="email@example.com" />
          </Form.Item>

          {!editingAdmin && (
            <Form.Item
              name="password"
              label="Parol"
              rules={[
                { required: true, message: 'Iltimos parol kiriting!' },
                { min: 6, message: 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak!' }
              ]}
            >
              <Input.Password placeholder="Kamida 6 ta belgi" />
            </Form.Item>
          )}

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
          >
            <Select placeholder="Statusni tanlang">
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="inactive">Nofaol</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Admins;