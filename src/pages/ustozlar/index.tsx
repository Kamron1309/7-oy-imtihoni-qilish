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
  Select,
  Tooltip,
  Descriptions,
  Row,
  Col,
  Statistic
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  BookOutlined,
  EyeOutlined,
  LogoutOutlined,
  EnterOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';

interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  specialization: string;
  experience: number;
  salary: number;
  status: 'active' | 'inactive' | 'fired';
  hireDate: string;
  fireDate?: string;
  address?: string;
  notes?: string;
  createdAt: string;
}

const Teachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [form] = Form.useForm();
  const axios = useAxios();

  // Barcha ustozlarni olish
  const fetchAllTeachers = async () => {
    setLoading(true);
    try {
      const response = await axios({ 
        url: 'api/teacher/get-all-teachers', 
        method: 'GET' 
      });
      setTeachers(response.data || []);
    } catch (error: any) {
      console.error('Error fetching teachers:', error);
      // Demo ma'lumotlar
      setTeachers([
        {
          id: '1',
          name: 'Ali Valiyev',
          email: 'ali.valiyev@school.com',
          phone: '+998901234567',
          subject: 'Matematika',
          specialization: 'Algebra va geometriya',
          experience: 5,
          salary: 800,
          status: 'active',
          hireDate: '2022-03-15',
          address: 'Toshkent shahar, Yunusobod tumani',
          notes: 'Yaxshi o\'qituvchi',
          createdAt: '2022-03-15'
        },
        {
          id: '2',
          name: 'Zarina Qodirova',
          email: 'zarina.qodirova@school.com',
          phone: '+998907654321',
          subject: 'Fizika',
          specialization: 'Mexanika va elektrodinamika',
          experience: 8,
          salary: 900,
          status: 'active',
          hireDate: '2020-08-20',
          address: 'Toshkent shahar, Mirzo Ulug\'bek tumani',
          notes: 'Tajribali o\'qituvchi',
          createdAt: '2020-08-20'
        },
        {
          id: '3',
          name: 'Bahodir Tursunov',
          email: 'bahodir.tursunov@school.com',
          phone: '+998901112233',
          subject: 'Informatika',
          specialization: 'Dasturlash va ma\'lumotlar bazasi',
          experience: 3,
          salary: 750,
          status: 'fired',
          hireDate: '2023-01-10',
          fireDate: '2024-01-10',
          address: 'Toshkent shahar, Chilonzor tumani',
          notes: 'Ishdan bo\'shatilgan',
          createdAt: '2023-01-10'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTeachers();
  }, []);

  // Yangi ustoz yaratish
  const createTeacher = async (values: Omit<Teacher, 'id'>) => {
    try {
      const response = await axios({ 
        url: 'api/teacher/create-teacher', 
        method: 'POST',
        body: values
      });
      message.success('Ustoz muvaffaqiyatli yaratildi!');
      setModalVisible(false);
      form.resetFields();
      fetchAllTeachers();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ustoz yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Ustozni ishga qaytarish
  const returnTeacher = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/teacher/return-teacher/${id}`, 
        method: 'PUT'
      });
      message.success('Ustoz ishga qaytarildi!');
      fetchAllTeachers();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ustozni qaytarishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Ustozni ishdan bo'shatish
  const fireTeacher = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/teacher/fire-teacher/${id}`, 
        method: 'PUT'
      });
      message.success('Ustoz ishdan bo\'shatildi!');
      fetchAllTeachers();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ustozni ishdan bo\'shatishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Ustoz ma'lumotlarini olish
  const getTeacherDetails = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/teacher/get-teacher/${id}`, 
        method: 'GET'
      });
      return response.data;
    } catch (error: any) {
      message.error('Ustoz ma\'lumotlarini olishda xatolik!');
      throw error;
    }
  };

  // Ustozni o'chirish
  const deleteTeacher = async (id: string) => {
    try {
      await axios({ 
        url: `api/teacher/delete-teacher/${id}`, 
        method: 'DELETE' 
      });
      message.success('Ustoz muvaffaqiyatli o\'chirildi!');
      fetchAllTeachers();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ustozni o\'chirishda xatolik!';
      message.error(errorMessage);
    }
  };

  // Formni topshirish
  const onFinish = async (values: any) => {
    try {
      if (editingTeacher) {
        // Tahrirlash logikasi
        await axios({ 
          url: `api/teacher/update-teacher/${editingTeacher.id}`, 
          method: 'PUT',
          body: values
        });
        message.success('Ustoz ma\'lumotlari yangilandi!');
      } else {
        await createTeacher(values);
      }
      setModalVisible(false);
      setEditingTeacher(null);
      form.resetFields();
      fetchAllTeachers();
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Tafsilotlarni ko'rsatish
  const showDetails = async (teacher: Teacher) => {
    try {
      const details = await getTeacherDetails(teacher.id);
      setSelectedTeacher(details || teacher);
      setDetailModalVisible(true);
    } catch (error) {
      setSelectedTeacher(teacher);
      setDetailModalVisible(true);
    }
  };

  // Tahrirlash modalini ochish
  const handleEdit = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    form.setFieldsValue({
      name: teacher.name,
      email: teacher.email,
      phone: teacher.phone,
      subject: teacher.subject,
      specialization: teacher.specialization,
      experience: teacher.experience,
      salary: teacher.salary,
      address: teacher.address,
      notes: teacher.notes,
      status: teacher.status
    });
    setModalVisible(true);
  };

  // Yangi ustoz modalini ochish
  const handleCreate = () => {
    setEditingTeacher(null);
    form.setFieldsValue({
      status: 'active',
      experience: 1,
      salary: 500
    });
    setModalVisible(true);
  };

  // Modalni yopish
  const handleModalCancel = () => {
    setModalVisible(false);
    setEditingTeacher(null);
    form.resetFields();
  };

  // Statistika ma'lumotlari
  const getStats = () => {
    const total = teachers.length;
    const active = teachers.filter(t => t.status === 'active').length;
    const fired = teachers.filter(t => t.status === 'fired').length;
    const subjects = [...new Set(teachers.map(t => t.subject))];
    
    return { total, active, fired, subjects: subjects.length };
  };

  const stats = getStats();

  // Fanlar ro'yxati
  const subjects = [...new Set(teachers.map(t => t.subject))];

  // Filtrlangan ustozlar
  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = 
      teacher.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      teacher.email?.toLowerCase().includes(searchText.toLowerCase()) ||
      teacher.phone?.includes(searchText) ||
      teacher.subject?.toLowerCase().includes(searchText.toLowerCase()) ||
      teacher.specialization?.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = filterStatus === 'all' || teacher.status === filterStatus;
    const matchesSubject = filterSubject === 'all' || teacher.subject === filterSubject;

    return matchesSearch && matchesStatus && matchesSubject;
  });

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id: string) => `#${id?.toString().slice(-4) || '0000'}`
    },
    {
      title: 'Ustoz',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Teacher, b: Teacher) => a.name?.localeCompare(b.name),
      render: (name: string, record: Teacher) => (
        <Space direction="vertical" size={0}>
          <div className="font-medium flex items-center">
            <UserOutlined className="mr-2 text-blue-500" />
            {name}
          </div>
          <div className="text-xs text-gray-500">{record.email}</div>
        </Space>
      )
    },
    {
      title: 'Telefon',
      dataIndex: 'phone',
      key: 'phone',
      render: (phone: string) => (
        <div className="flex items-center">
          <PhoneOutlined className="mr-1 text-green-500" />
          {phone}
        </div>
      )
    },
    {
      title: 'Fan',
      dataIndex: 'subject',
      key: 'subject',
      render: (subject: string) => (
        <Tag icon={<BookOutlined />} color="blue">
          {subject}
        </Tag>
      )
    },
    {
      title: 'Mutaxassislik',
      dataIndex: 'specialization',
      key: 'specialization',
      ellipsis: true,
      render: (specialization: string) => (
        <Tooltip title={specialization}>
          <span>{specialization}</span>
        </Tooltip>
      )
    },
    {
      title: 'Tajriba',
      dataIndex: 'experience',
      key: 'experience',
      render: (experience: number) => `${experience} yil`,
      sorter: (a: Teacher, b: Teacher) => a.experience - b.experience
    },
    {
      title: 'Maosh',
      dataIndex: 'salary',
      key: 'salary',
      render: (salary: number) => `$${salary.toLocaleString()}`,
      sorter: (a: Teacher, b: Teacher) => a.salary - b.salary
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={
          status === 'active' ? 'green' : 
          status === 'fired' ? 'red' : 
          'orange'
        }>
          {status === 'active' ? 'Faol' : 
           status === 'fired' ? 'Ishdan bo\'shatilgan' : 
           'Nofaol'}
        </Tag>
      )
    },
    {
      title: 'Ishga qabul',
      dataIndex: 'hireDate',
      key: 'hireDate',
      render: (date: string) => new Date(date).toLocaleDateString('uz-UZ'),
      sorter: (a: Teacher, b: Teacher) => 
        new Date(a.hireDate).getTime() - new Date(b.hireDate).getTime()
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 200,
      render: (_: any, record: Teacher) => (
        <Space size="small">
          <Tooltip title="Ko'rish">
            <Button 
              icon={<EyeOutlined />} 
              size="small"
              onClick={() => showDetails(record)}
            />
          </Tooltip>

          <Tooltip title="Tahrirlash">
            <Button 
              icon={<EditOutlined />} 
              size="small"
              type="primary"
              ghost
              onClick={() => handleEdit(record)}
            />
          </Tooltip>

          {record.status === 'fired' ? (
            <Tooltip title="Ishga qaytarish">
              <Button 
                icon={<EnterOutlined />} 
                size="small"
                type="primary"
                onClick={() => returnTeacher(record.id)}
              />
            </Tooltip>
          ) : (
            <Tooltip title="Ishdan bo'shatish">
              <Button 
                icon={<LogoutOutlined />} 
                size="small"
                danger
                onClick={() => fireTeacher(record.id)}
              />
            </Tooltip>
          )}

          <Popconfirm
            title="Ustozni o'chirish"
            description="Haqiqatan ham bu ustozni o'chirmoqchimisiz?"
            onConfirm={() => deleteTeacher(record.id)}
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
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <TeamOutlined className="mr-2 text-blue-500" />
            Ustozlar Boshqaruvi
          </h1>
          <p className="text-gray-600">O'quv markazi ustozlarini boshqarish</p>
        </div>
        
        <Space>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={fetchAllTeachers}
            loading={loading}
          >
            Yangilash
          </Button>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            size="large"
            onClick={handleCreate}
          >
            Yangi Ustoz
          </Button>
        </Space>
      </div>

      {/* Statistika */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="Jami Ustozlar"
              value={stats.total}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Faol Ustozlar"
              value={stats.active}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Ishdan Bo'shatilgan"
              value={stats.fired}
              prefix={<LogoutOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Fanlar"
              value={stats.subjects}
              prefix={<BookOutlined />}
              valueStyle={{ color: '#722ed1' }}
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
              placeholder="Ism, email, telefon, fan yoki mutaxassislik boʻyicha qidirish..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-80"
              allowClear
            />
            
            <Select
              value={filterStatus}
              onChange={setFilterStatus}
              className="w-40"
              placeholder="Status"
            >
              <Select.Option value="all">Barcha statuslar</Select.Option>
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="inactive">Nofaol</Select.Option>
              <Select.Option value="fired">Ishdan bo'shatilgan</Select.Option>
            </Select>

            <Select
              value={filterSubject}
              onChange={setFilterSubject}
              className="w-40"
              placeholder="Fan"
            >
              <Select.Option value="all">Barcha fanlar</Select.Option>
              {subjects.map(subject => (
                <Select.Option key={subject} value={subject}>
                  {subject}
                </Select.Option>
              ))}
            </Select>
          </div>
          
          <div className="text-sm text-gray-500">
            Ko'rsatilmoqda: <strong>{filteredTeachers.length}</strong> ta ustoz
          </div>
        </div>

        <Table
          columns={columns}
          dataSource={filteredTeachers}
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
          scroll={{ x: 1300 }}
          size="middle"
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={
          <div className="flex items-center">
            {editingTeacher ? (
              <>
                <EditOutlined className="mr-2 text-blue-500" />
                Ustozni Tahrirlash
              </>
            ) : (
              <>
                <PlusOutlined className="mr-2 text-green-500" />
                Yangi Ustoz Yaratish
              </>
            )}
          </div>
        }
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={handleModalCancel}
        width={600}
        confirmLoading={loading}
        okText={editingTeacher ? "Yangilash" : "Yaratish"}
        cancelText="Bekor qilish"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
        >
          <Form.Item
            name="name"
            label="Ustoz Ismi"
            rules={[
              { required: true, message: 'Iltimos ism kiriting!' },
              { min: 2, message: 'Ism kamida 2 ta belgidan iborat boʻlishi kerak!' }
            ]}
          >
            <Input 
              prefix={<UserOutlined />}
              placeholder="Ustoz ismini kiriting" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email Manzili"
            rules={[
              { required: true, message: 'Iltimos email kiriting!' },
              { type: 'email', message: 'Iltimos toʻgʻri email formatida kiriting!' }
            ]}
          >
            <Input 
              prefix={<MailOutlined />}
              placeholder="email@example.com" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Telefon Raqami"
            rules={[
              { required: true, message: 'Iltimos telefon raqamini kiriting!' },
              { pattern: /^\+?[0-9\s\-\(\)]+$/, message: 'Iltimos toʻgʻri telefon raqamini kiriting!' }
            ]}
          >
            <Input 
              prefix={<PhoneOutlined />}
              placeholder="+998901234567" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="subject"
            label="Fan"
            rules={[{ required: true, message: 'Iltimos fan tanlang!' }]}
          >
            <Select size="large" placeholder="Fanni tanlang">
              <Select.Option value="Matematika">Matematika</Select.Option>
              <Select.Option value="Fizika">Fizika</Select.Option>
              <Select.Option value="Informatika">Informatika</Select.Option>
              <Select.Option value="Ingliz tili">Ingliz tili</Select.Option>
              <Select.Option value="Kimyo">Kimyo</Select.Option>
              <Select.Option value="Biologiya">Biologiya</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="specialization"
            label="Mutaxassislik"
            rules={[{ required: true, message: 'Iltimos mutaxassislik kiriting!' }]}
          >
            <Input 
              placeholder="Mutaxassislik sohasi" 
              size="large"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="experience"
                label="Tajriba (yil)"
                rules={[{ required: true, message: 'Iltimos tajriba kiriting!' }]}
              >
                <Input 
                  type="number"
                  min={0}
                  max={50}
                  placeholder="Tajriba yili" 
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="salary"
                label="Maosh ($)"
                rules={[{ required: true, message: 'Iltimos maosh kiriting!' }]}
              >
                <Input 
                  type="number"
                  min={0}
                  placeholder="Maosh miqdori" 
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="address"
            label="Manzil"
          >
            <Input.TextArea 
              placeholder="Ustoz manzili..." 
              rows={2}
            />
          </Form.Item>

          <Form.Item
            name="notes"
            label="Qo'shimcha ma'lumotlar"
          >
            <Input.TextArea 
              placeholder="Qo'shimcha ma'lumotlar..." 
              rows={2}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
          >
            <Select size="large" placeholder="Statusni tanlang">
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="inactive">Nofaol</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Details Modal */}
      <Modal
        title="Ustoz Ma'lumotlari"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Yopish
          </Button>
        ]}
        width={700}
      >
        {selectedTeacher && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="Ism" span={2}>
              {selectedTeacher.name}
            </Descriptions.Item>
            <Descriptions.Item label="Email">{selectedTeacher.email}</Descriptions.Item>
            <Descriptions.Item label="Telefon">{selectedTeacher.phone}</Descriptions.Item>
            <Descriptions.Item label="Fan">{selectedTeacher.subject}</Descriptions.Item>
            <Descriptions.Item label="Mutaxassislik">{selectedTeacher.specialization}</Descriptions.Item>
            <Descriptions.Item label="Tajriba">{selectedTeacher.experience} yil</Descriptions.Item>
            <Descriptions.Item label="Maosh">${selectedTeacher.salary?.toLocaleString()}</Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={
                selectedTeacher.status === 'active' ? 'green' : 
                selectedTeacher.status === 'fired' ? 'red' : 
                'orange'
              }>
                {selectedTeacher.status === 'active' ? 'Faol' : 
                 selectedTeacher.status === 'fired' ? 'Ishdan bo\'shatilgan' : 
                 'Nofaol'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Ishga qabul">
              {new Date(selectedTeacher.hireDate).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
            {selectedTeacher.fireDate && (
              <Descriptions.Item label="Ishdan bo'shatilgan">
                {new Date(selectedTeacher.fireDate).toLocaleDateString('uz-UZ')}
              </Descriptions.Item>
            )}
            {selectedTeacher.address && (
              <Descriptions.Item label="Manzil" span={2}>
                {selectedTeacher.address}
              </Descriptions.Item>
            )}
            {selectedTeacher.notes && (
              <Descriptions.Item label="Qo'shimcha ma'lumotlar" span={2}>
                {selectedTeacher.notes}
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default Teachers;