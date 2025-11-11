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
  Statistic,
  DatePicker,
  InputNumber,
  Steps
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  TeamOutlined,
  LogoutOutlined,
  EnterOutlined,
  BookOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';
import dayjs from 'dayjs';

const { Option } = Select;
const { TextArea } = Input;

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  groupId?: string;
  groupName?: string;
  course?: string;
  status: 'active' | 'inactive' | 'left' | 'completed';
  joinDate: string;
  leaveDate?: string;
  returnDate?: string;
  balance: number;
  address?: string;
  notes?: string;
  createdAt: string;
}

interface Group {
  id: string;
  name: string;
  course: string;
  teacher: string;
  maxStudents: number;
  currentStudents: number;
}

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [groupModalVisible, setGroupModalVisible] = useState(false);
  const [leaveModalVisible, setLeaveModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [actionStudent, setActionStudent] = useState<Student | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterGroup, setFilterGroup] = useState<string>('all');
  const [searchGroupText, setSearchGroupText] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const [groupForm] = Form.useForm();
  const [leaveForm] = Form.useForm();
  const axios = useAxios();

  // Barcha studentlarni olish
  const fetchAllStudents = async () => {
    setLoading(true);
    try {
      const searchParams = new URLSearchParams();
      if (searchText) searchParams.append('search', searchText);
      if (filterStatus !== 'all') searchParams.append('status', filterStatus);
      
      const response = await axios({ 
        url: `api/student/get-all-students?${searchParams.toString()}`, 
        method: 'GET' 
      });
      setStudents(response.data || []);
    } catch (error: any) {
      console.error('Error fetching students:', error);
      // Demo ma'lumotlar
      setStudents([
        {
          id: '1',
          name: 'Davron Hasanov',
          email: 'davron@example.com',
          phone: '+998901234567',
          groupId: 'g1',
          groupName: 'Frontend dasturlash N131',
          course: 'Frontend Development',
          status: 'active',
          joinDate: '2024-01-15',
          balance: 200,
          address: 'Toshkent shahar, Yunusobod tumani',
          notes: 'Yaxshi o\'quvchi',
          createdAt: '2024-01-15'
        },
        {
          id: '2',
          name: 'Malika Qodirova',
          email: 'malika@example.com',
          phone: '+998907654321',
          groupId: 'g2',
          groupName: 'Backend dasturlash B245',
          course: 'Backend Development',
          status: 'active',
          joinDate: '2024-02-01',
          balance: 150,
          address: 'Toshkent shahar, Mirzo Ulug\'bek tumani',
          createdAt: '2024-02-01'
        },
        {
          id: '3',
          name: 'Javohir Tursunov',
          email: 'javohir@example.com',
          phone: '+998901112233',
          groupId: 'g1',
          groupName: 'Frontend dasturlash N131',
          course: 'Frontend Development',
          status: 'left',
          joinDate: '2024-01-15',
          leaveDate: '2024-03-01',
          balance: 0,
          address: 'Toshkent shahar, Chilonzor tumani',
          notes: 'Shaxsiy sabablar',
          createdAt: '2024-01-15'
        },
        {
          id: '4',
          name: 'Sarvar Abdullayev',
          email: 'sarvar@example.com',
          phone: '+998904445566',
          status: 'inactive',
          joinDate: '2024-01-20',
          balance: 300,
          address: 'Toshkent shahar, Yashnobod tumani',
          createdAt: '2024-01-20'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Guruhlarni qidirish
  const searchGroups = async (search: string) => {
    try {
      const response = await axios({ 
        url: `api/student/search-group?name=${encodeURIComponent(search)}`, 
        method: 'GET' 
      });
      setGroups(response.data || []);
    } catch (error: any) {
      console.error('Error searching groups:', error);
      // Demo guruhlar
      setGroups([
        {
          id: 'g1',
          name: 'Frontend dasturlash N131',
          course: 'Frontend Development',
          teacher: 'Ali Valiyev',
          maxStudents: 20,
          currentStudents: 15
        },
        {
          id: 'g2',
          name: 'Backend dasturlash B245',
          course: 'Backend Development',
          teacher: 'Zarina Qodirova',
          maxStudents: 18,
          currentStudents: 12
        },
        {
          id: 'g3',
          name: 'Python DSA G78',
          course: 'Python Data Structures',
          teacher: 'Bahodir Tursunov',
          maxStudents: 20,
          currentStudents: 18
        }
      ]);
    }
  };

  // Bitta student ma'lumotlarini olish
  const getStudentDetails = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/student/student/${id}`, 
        method: 'GET' 
      });
      return response.data;
    } catch (error: any) {
      message.error('Student ma\'lumotlarini olishda xatolik!');
      throw error;
    }
  };

  useEffect(() => {
    fetchAllStudents();
    searchGroups('');
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchAllStudents();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchText, filterStatus]);

  // Yangi student yaratish
  const createStudent = async (values: any) => {
    try {
      const response = await axios({ 
        url: 'api/student/create-student', 
        method: 'POST',
        body: values
      });
      message.success('Student muvaffaqiyatli yaratildi!');
      setModalVisible(false);
      form.resetFields();
      fetchAllStudents();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Student yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Studentni guruhga qo'shish
  const addStudentToGroup = async (studentId: string, groupId: string) => {
    try {
      const response = await axios({ 
        url: 'api/student/added-new-group-student', 
        method: 'POST',
        body: { studentId, groupId }
      });
      message.success('Student guruhga muvaffaqiyatli qo\'shildi!');
      setGroupModalVisible(false);
      groupForm.resetFields();
      fetchAllStudents();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Studentni guruhga qo\'shishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Studentni qaytarish
  const returnStudent = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/student/return-student/${id}`, 
        method: 'PUT' 
      });
      message.success('Student muvaffaqiyatli qaytarildi!');
      fetchAllStudents();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Studentni qaytarishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Studentni ketish
  const leaveStudent = async (id: string, reason: string) => {
    try {
      const response = await axios({ 
        url: `api/student/leave-student/${id}`, 
        method: 'PUT',
        body: { reason }
      });
      message.success('Student ketishi rasmiylashtirildi!');
      setLeaveModalVisible(false);
      leaveForm.resetFields();
      fetchAllStudents();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Studentni ketishini rasmiylashtirishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Studentni qaytarish (ketganidan so'ng)
  const returnLeaveStudent = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/student/return-leave-student/${id}`, 
        method: 'PUT' 
      });
      message.success('Student qayta qabul qilindi!');
      fetchAllStudents();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Studentni qayta qabul qilishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Studentni o'chirish
  const deleteStudent = async (id: string) => {
    try {
      await axios({ 
        url: `api/student/delete-student/${id}`, 
        method: 'DELETE' 
      });
      message.success('Student muvaffaqiyatli o\'chirildi!');
      fetchAllStudents();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Studentni o\'chirishda xatolik!';
      message.error(errorMessage);
    }
  };

  // Formni topshirish
  const onFinish = async (values: any) => {
    try {
      if (editingStudent) {
        // Tahrirlash logikasi
        await axios({ 
          url: `api/student/update-student/${editingStudent.id}`, 
          method: 'PUT',
          body: values
        });
        message.success('Student ma\'lumotlari yangilandi!');
      } else {
        await createStudent(values);
      }
      setModalVisible(false);
      setEditingStudent(null);
      form.resetFields();
      fetchAllStudents();
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Guruhga qo'shish formasi
  const onGroupFinish = async (values: any) => {
    if (!actionStudent) return;
    try {
      await addStudentToGroup(actionStudent.id, values.groupId);
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Ketish formasi
  const onLeaveFinish = async (values: any) => {
    if (!actionStudent) return;
    try {
      await leaveStudent(actionStudent.id, values.reason);
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Tafsilotlarni ko'rsatish
  const showDetails = async (student: Student) => {
    try {
      const details = await getStudentDetails(student.id);
      setSelectedStudent(details || student);
      setDetailModalVisible(true);
    } catch (error) {
      setSelectedStudent(student);
      setDetailModalVisible(true);
    }
  };

  // Guruhga qo'shish modalini ochish
  const handleAddToGroup = (student: Student) => {
    setActionStudent(student);
    setGroupModalVisible(true);
    searchGroups('');
  };

  // Ketish modalini ochish
  const handleLeave = (student: Student) => {
    setActionStudent(student);
    setLeaveModalVisible(true);
  };

  // Tahrirlash modalini ochish
  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    form.setFieldsValue({
      name: student.name,
      email: student.email,
      phone: student.phone,
      balance: student.balance,
      address: student.address,
      notes: student.notes,
      status: student.status
    });
    setModalVisible(true);
  };

  // Yangi student modalini ochish
  const handleCreate = () => {
    setEditingStudent(null);
    setCurrentStep(0);
    form.setFieldsValue({
      status: 'active',
      balance: 0
    });
    setModalVisible(true);
  };

  // Modalni yopish
  const handleModalCancel = () => {
    setModalVisible(false);
    setGroupModalVisible(false);
    setLeaveModalVisible(false);
    setEditingStudent(null);
    setActionStudent(null);
    form.resetFields();
    groupForm.resetFields();
    leaveForm.resetFields();
  };

  // Statistika ma'lumotlari
  const getStats = () => {
    const total = students.length;
    const active = students.filter(s => s.status === 'active').length;
    const left = students.filter(s => s.status === 'left').length;
    const inactive = students.filter(s => s.status === 'inactive').length;
    const totalBalance = students.reduce((sum, student) => sum + student.balance, 0);
    
    return { total, active, left, inactive, totalBalance };
  };

  const stats = getStats();

  // Guruhlar ro'yxati
  const groupOptions = groups.map(group => ({
    value: group.id,
    label: `${group.name} (${group.currentStudents}/${group.maxStudents}) - ${group.teacher}`
  }));

  // Filtrlangan studentlar
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      student.email?.toLowerCase().includes(searchText.toLowerCase()) ||
      student.phone?.includes(searchText) ||
      student.groupName?.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    const matchesGroup = filterGroup === 'all' || student.groupId === filterGroup;

    return matchesSearch && matchesStatus && matchesGroup;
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
      title: 'Student',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Student, b: Student) => a.name?.localeCompare(b.name),
      render: (name: string, record: Student) => (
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
      title: 'Guruh',
      dataIndex: 'groupName',
      key: 'groupName',
      render: (groupName: string, record: Student) => (
        groupName ? (
          <Tag icon={<BookOutlined />} color="blue">
            {groupName}
          </Tag>
        ) : (
          <Tag color="orange">Guruhsiz</Tag>
        )
      )
    },
    {
      title: 'Balans',
      dataIndex: 'balance',
      key: 'balance',
      render: (balance: number) => (
        <Tag color={balance > 0 ? 'green' : 'red'}>
          ${balance}
        </Tag>
      ),
      sorter: (a: Student, b: Student) => a.balance - b.balance
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={
          status === 'active' ? 'green' : 
          status === 'left' ? 'red' : 
          status === 'completed' ? 'blue' : 
          'orange'
        }>
          {status === 'active' ? 'Faol' : 
           status === 'left' ? 'Ketgan' : 
           status === 'completed' ? 'Tamomlagan' : 
           'Nofaol'}
        </Tag>
      )
    },
    {
      title: 'Qo\'shilgan',
      dataIndex: 'joinDate',
      key: 'joinDate',
      render: (date: string) => new Date(date).toLocaleDateString('uz-UZ'),
      sorter: (a: Student, b: Student) => 
        new Date(a.joinDate).getTime() - new Date(b.joinDate).getTime()
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 200,
      render: (_: any, record: Student) => (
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

          {!record.groupId && record.status === 'active' && (
            <Tooltip title="Guruhga qo'shish">
              <Button 
                icon={<TeamOutlined />} 
                size="small"
                onClick={() => handleAddToGroup(record)}
              />
            </Tooltip>
          )}

          {record.status === 'active' && (
            <Tooltip title="Ketish">
              <Button 
                icon={<LogoutOutlined />} 
                size="small"
                danger
                onClick={() => handleLeave(record)}
              />
            </Tooltip>
          )}

          {record.status === 'left' && (
            <Tooltip title="Qaytarish">
              <Button 
                icon={<EnterOutlined />} 
                size="small"
                type="primary"
                onClick={() => returnLeaveStudent(record.id)}
              />
            </Tooltip>
          )}

          <Popconfirm
            title="Studentni o'chirish"
            description="Haqiqatan ham bu studentni o'chirmoqchimisiz?"
            onConfirm={() => deleteStudent(record.id)}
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

  const steps = [
    {
      title: 'Asosiy ma\'lumotlar',
      content: (
        <>
          <Form.Item
            name="name"
            label="Student Ismi"
            rules={[{ required: true, message: 'Iltimos ism kiriting!' }]}
          >
            <Input 
              prefix={<UserOutlined />}
              placeholder="Student ismini kiriting" 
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
        </>
      ),
    },
    {
      title: 'Qo\'shimcha ma\'lumotlar',
      content: (
        <>
          <Form.Item
            name="balance"
            label="Balans ($)"
            rules={[{ required: true, message: 'Iltimos balans kiriting!' }]}
          >
            <InputNumber 
              min={0}
              placeholder="0"
              style={{ width: '100%' }}
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="address"
            label="Manzil"
          >
            <Input.TextArea 
              placeholder="Student manzili..." 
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
        </>
      ),
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <UserOutlined className="mr-2 text-blue-500" />
            Studentlar Boshqaruvi
          </h1>
          <p className="text-gray-600">O'quv markazi studentlarini boshqarish</p>
        </div>
        
        <Space>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={fetchAllStudents}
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
            Yangi Student
          </Button>
        </Space>
      </div>

      {/* Statistika */}
      <Row gutter={16} className="mb-6">
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami Studentlar"
              value={stats.total}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Faol Studentlar"
              value={stats.active}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Ketgan Studentlar"
              value={stats.left}
              prefix={<LogoutOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Nofaol Studentlar"
              value={stats.inactive}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami Balans"
              value={stats.totalBalance}
              prefix="$"
              valueStyle={{ color: '#13c2c2' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="O'rtacha Balans"
              value={Math.round(stats.totalBalance / Math.max(stats.total, 1))}
              prefix="$"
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
              placeholder="Ism, email, telefon yoki guruh boʻyicha qidirish..."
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
              <Select.Option value="left">Ketgan</Select.Option>
              <Select.Option value="completed">Tamomlagan</Select.Option>
            </Select>

            <Select
              value={filterGroup}
              onChange={setFilterGroup}
              className="w-40"
              placeholder="Guruh"
            >
              <Select.Option value="all">Barcha guruhlar</Select.Option>
              {[...new Set(students.filter(s => s.groupId).map(s => s.groupId))].map(groupId => {
                const group = students.find(s => s.groupId === groupId);
                return (
                  <Select.Option key={groupId} value={groupId}>
                    {group?.groupName}
                  </Select.Option>
                );
              })}
              <Select.Option value="nogroup">Guruhsiz</Select.Option>
            </Select>
          </div>
          
          <div className="text-sm text-gray-500">
            Ko'rsatilmoqda: <strong>{filteredStudents.length}</strong> ta student
          </div>
        </div>

        <Table
          columns={columns}
          dataSource={filteredStudents}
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
          scroll={{ x: 1400 }}
          size="middle"
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={
          <div className="flex items-center">
            {editingStudent ? (
              <>
                <EditOutlined className="mr-2 text-blue-500" />
                Studentni Tahrirlash
              </>
            ) : (
              <>
                <PlusOutlined className="mr-2 text-green-500" />
                Yangi Student Yaratish
              </>
            )}
          </div>
        }
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={handleModalCancel}
        width={600}
        confirmLoading={loading}
        okText={editingStudent ? "Yangilash" : "Yaratish"}
        cancelText="Bekor qilish"
      >
        {!editingStudent && (
          <Steps current={currentStep} className="mb-6">
            {steps.map((step, index) => (
              <Steps.Step key={index} title={step.title} />
            ))}
          </Steps>
        )}
        
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
        >
          {!editingStudent ? (
            steps[currentStep].content
          ) : (
            <>
              <Form.Item
                name="name"
                label="Student Ismi"
                rules={[{ required: true, message: 'Iltimos ism kiriting!' }]}
              >
                <Input 
                  prefix={<UserOutlined />}
                  placeholder="Student ismini kiriting" 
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
                name="balance"
                label="Balans ($)"
                rules={[{ required: true, message: 'Iltimos balans kiriting!' }]}
              >
                <InputNumber 
                  min={0}
                  placeholder="0"
                  style={{ width: '100%' }}
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="address"
                label="Manzil"
              >
                <Input.TextArea 
                  placeholder="Student manzili..." 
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
                  <Select.Option value="left">Ketgan</Select.Option>
                </Select>
              </Form.Item>
            </>
          )}
        </Form>

        {!editingStudent && currentStep < steps.length - 1 && (
          <div className="flex justify-between mt-4">
            <Button onClick={() => setCurrentStep(currentStep + 1)} type="primary">
              Keyingi qadam
            </Button>
          </div>
        )}
      </Modal>

      {/* Add to Group Modal */}
      <Modal
        title={
          <div className="flex items-center">
            <TeamOutlined className="mr-2 text-blue-500" />
            Studentni Guruhga Qo'shish
          </div>
        }
        open={groupModalVisible}
        onOk={() => groupForm.submit()}
        onCancel={handleModalCancel}
        width={500}
        confirmLoading={loading}
        okText="Qo'shish"
        cancelText="Bekor qilish"
      >
        {actionStudent && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="font-semibold">Student: {actionStudent.name}</div>
            <div className="text-sm text-gray-600">{actionStudent.email}</div>
          </div>
        )}
        
        <Form
          form={groupForm}
          layout="vertical"
          onFinish={onGroupFinish}
        >
          <Form.Item
            name="groupId"
            label="Guruh"
            rules={[{ required: true, message: 'Iltimos guruh tanlang!' }]}
          >
            <Select 
              showSearch
              placeholder="Guruhni tanlang yoki qidiring"
              size="large"
              options={groupOptions}
              onSearch={searchGroups}
              filterOption={false}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Leave Modal */}
      <Modal
        title={
          <div className="flex items-center">
            <LogoutOutlined className="mr-2 text-red-500" />
            Student Ketishi
          </div>
        }
        open={leaveModalVisible}
        onOk={() => leaveForm.submit()}
        onCancel={handleModalCancel}
        width={500}
        confirmLoading={loading}
        okText="Ketishni Tasdiqlash"
        cancelText="Bekor qilish"
        okType="danger"
      >
        {actionStudent && (
          <div className="mb-4 p-3 bg-red-50 rounded-lg">
            <div className="font-semibold">Student: {actionStudent.name}</div>
            <div className="text-sm text-gray-600">
              {actionStudent.groupName && `Guruh: ${actionStudent.groupName}`}
            </div>
          </div>
        )}
        
        <Form
          form={leaveForm}
          layout="vertical"
          onFinish={onLeaveFinish}
        >
          <Form.Item
            name="reason"
            label="Ketish Sababi"
            rules={[{ required: true, message: 'Iltimos ketish sababini kiriting!' }]}
          >
            <Input.TextArea 
              placeholder="Student ketishining sababi..." 
              rows={3}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Details Modal */}
      <Modal
        title="Student Ma'lumotlari"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Yopish
          </Button>
        ]}
        width={700}
      >
        {selectedStudent && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="Ism" span={2}>
              {selectedStudent.name}
            </Descriptions.Item>
            <Descriptions.Item label="Email">{selectedStudent.email}</Descriptions.Item>
            <Descriptions.Item label="Telefon">{selectedStudent.phone}</Descriptions.Item>
            <Descriptions.Item label="Guruh">{selectedStudent.groupName || '-'}</Descriptions.Item>
            <Descriptions.Item label="Kurs">{selectedStudent.course || '-'}</Descriptions.Item>
            <Descriptions.Item label="Balans">${selectedStudent.balance}</Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={
                selectedStudent.status === 'active' ? 'green' : 
                selectedStudent.status === 'left' ? 'red' : 
                selectedStudent.status === 'completed' ? 'blue' : 
                'orange'
              }>
                {selectedStudent.status === 'active' ? 'Faol' : 
                 selectedStudent.status === 'left' ? 'Ketgan' : 
                 selectedStudent.status === 'completed' ? 'Tamomlagan' : 
                 'Nofaol'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Qo'shilgan">
              {new Date(selectedStudent.joinDate).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
            {selectedStudent.leaveDate && (
              <Descriptions.Item label="Ketgan">
                {new Date(selectedStudent.leaveDate).toLocaleDateString('uz-UZ')}
              </Descriptions.Item>
            )}
            {selectedStudent.returnDate && (
              <Descriptions.Item label="Qaytgan">
                {new Date(selectedStudent.returnDate).toLocaleDateString('uz-UZ')}
              </Descriptions.Item>
            )}
            {selectedStudent.address && (
              <Descriptions.Item label="Manzil" span={2}>
                {selectedStudent.address}
              </Descriptions.Item>
            )}
            {selectedStudent.notes && (
              <Descriptions.Item label="Qo'shimcha ma'lumotlar" span={2}>
                {selectedStudent.notes}
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default Students;