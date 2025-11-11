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
  InputNumber
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  TeamOutlined,
  BookOutlined,
  UserOutlined,
  CalendarOutlined,
  PlayCircleOutlined,
  StopOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;
const { TextArea } = Input;

interface Group {
  id: string;
  name: string;
  course: string;
  teacher: string;
  teacherId: string;
  studentCount: number;
  maxStudents: number;
  schedule: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'upcoming' | 'cancelled';
  room: string;
  price: number;
  description?: string;
  createdAt: string;
}

interface Course {
  id: string;
  name: string;
  duration: string;
  price: number;
}

interface Teacher {
  id: string;
  name: string;
  subject: string;
}

const Groups: React.FC = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCourse, setFilterCourse] = useState<string>('all');
  const [searchCourseText, setSearchCourseText] = useState('');
  const [searchTeacherText, setSearchTeacherText] = useState('');
  const [form] = Form.useForm();
  const axios = useAxios();

  // Barcha guruhlarni olish
  const fetchAllGroups = async () => {
    setLoading(true);
    try {
      const searchQuery = searchText ? `?search=${encodeURIComponent(searchText)}` : '';
      const response = await axios({ 
        url: `api/group/get-all-group${searchQuery}`, 
        method: 'GET' 
      });
      setGroups(response.data || []);
    } catch (error: any) {
      console.error('Error fetching groups:', error);
      // Demo ma'lumotlar
      setGroups([
        {
          id: '1',
          name: 'Frontend dasturlash N131',
          course: 'Frontend Development',
          teacher: 'Ali Valiyev',
          teacherId: 't1',
          studentCount: 15,
          maxStudents: 20,
          schedule: 'Dushanba, Chorshanba, Juma - 18:00-20:00',
          startDate: '2024-01-15',
          endDate: '2024-06-15',
          status: 'active',
          room: 'A-101',
          price: 200,
          description: 'React va Vue.js asoslari',
          createdAt: '2024-01-10'
        },
        {
          id: '2',
          name: 'Backend dasturlash B245',
          course: 'Backend Development',
          teacher: 'Zarina Qodirova',
          teacherId: 't2',
          studentCount: 12,
          maxStudents: 18,
          schedule: 'Seshanba, Payshanba - 17:00-19:00',
          startDate: '2024-02-01',
          status: 'upcoming',
          room: 'B-205',
          price: 250,
          description: 'Node.js va MongoDB',
          createdAt: '2024-01-20'
        },
        {
          id: '3',
          name: 'Python DSA G78',
          course: 'Python Data Structures',
          teacher: 'Bahodir Tursunov',
          teacherId: 't3',
          studentCount: 20,
          maxStudents: 20,
          schedule: 'Dushanba, Chorshanba, Juma - 16:00-18:00',
          startDate: '2023-09-01',
          endDate: '2024-01-30',
          status: 'completed',
          room: 'C-102',
          price: 180,
          description: 'Python dasturlash va ma\'lumotlar tuzilmasi',
          createdAt: '2023-08-25'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Kurslarni qidirish
  const searchCourses = async (search: string) => {
    try {
      const response = await axios({ 
        url: `api/group/search-course?search=${encodeURIComponent(search)}`, 
        method: 'GET' 
      });
      setCourses(response.data || []);
    } catch (error: any) {
      console.error('Error searching courses:', error);
      // Demo kurslar
      setCourses([
        { id: 'c1', name: 'Frontend Development', duration: '6 oy', price: 200 },
        { id: 'c2', name: 'Backend Development', duration: '6 oy', price: 250 },
        { id: 'c3', name: 'Python Data Structures', duration: '5 oy', price: 180 },
        { id: 'c4', name: 'Mobile Development', duration: '7 oy', price: 300 },
        { id: 'c5', name: 'Data Science', duration: '8 oy', price: 350 }
      ]);
    }
  };

  // Ustozlarni qidirish
  const searchTeachers = async (search: string) => {
    try {
      const response = await axios({ 
        url: `api/group/search-teacher?name=${encodeURIComponent(search)}`, 
        method: 'GET' 
      });
      setTeachers(response.data || []);
    } catch (error: any) {
      console.error('Error searching teachers:', error);
      // Demo ustozlar
      setTeachers([
        { id: 't1', name: 'Ali Valiyev', subject: 'Frontend' },
        { id: 't2', name: 'Zarina Qodirova', subject: 'Backend' },
        { id: 't3', name: 'Bahodir Tursunov', subject: 'Python' },
        { id: 't4', name: 'Davron Hasanov', subject: 'Mobile' },
        { id: 't5', name: 'Malika Qodirova', subject: 'Data Science' }
      ]);
    }
  };

  // Bitta guruh ma'lumotlarini olish
  const getGroupDetails = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/group/one-group/${id}`, 
        method: 'GET' 
      });
      return response.data;
    } catch (error: any) {
      message.error('Guruh ma\'lumotlarini olishda xatolik!');
      throw error;
    }
  };

  useEffect(() => {
    fetchAllGroups();
    searchCourses('');
    searchTeachers('');
  }, []);

  useEffect(() => {
    if (searchText) {
      const timeoutId = setTimeout(() => {
        fetchAllGroups();
      }, 500);
      return () => clearTimeout(timeoutId);
    } else {
      fetchAllGroups();
    }
  }, [searchText]);

  // Yangi guruh yaratish
  const createGroup = async (values: any) => {
    try {
      const response = await axios({ 
        url: 'api/group/create-group', 
        method: 'POST',
        body: values
      });
      message.success('Guruh muvaffaqiyatli yaratildi!');
      setModalVisible(false);
      form.resetFields();
      fetchAllGroups();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Guruh yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Guruhni tahrirlash
  const editGroup = async (values: any) => {
    if (!editingGroup) return;
    
    try {
      const response = await axios({ 
        url: `api/group/edit-end-group/${editingGroup.id}`, 
        method: 'PUT',
        body: values
      });
      message.success('Guruh muvaffaqiyatli yangilandi!');
      setModalVisible(false);
      setEditingGroup(null);
      form.resetFields();
      fetchAllGroups();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Guruhni yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Guruhni yakunlash
  const endGroup = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/group/end-group/${id}`, 
        method: 'PUT' 
      });
      message.success('Guruh muvaffaqiyatli yakunlandi!');
      fetchAllGroups();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Guruhni yakunlashda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Guruhni o'chirish
  const deleteGroup = async (id: string) => {
    try {
      await axios({ 
        url: `api/group/delete-group/${id}`, 
        method: 'DELETE' 
      });
      message.success('Guruh muvaffaqiyatli o\'chirildi!');
      fetchAllGroups();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Guruhni o\'chirishda xatolik!';
      message.error(errorMessage);
    }
  };

  // Formni topshirish
  const onFinish = async (values: any) => {
    try {
      if (editingGroup) {
        await editGroup(values);
      } else {
        await createGroup(values);
      }
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Tafsilotlarni ko'rsatish
  const showDetails = async (group: Group) => {
    try {
      const details = await getGroupDetails(group.id);
      setSelectedGroup(details || group);
      setDetailModalVisible(true);
    } catch (error) {
      setSelectedGroup(group);
      setDetailModalVisible(true);
    }
  };

  // Tahrirlash modalini ochish
  const handleEdit = (group: Group) => {
    setEditingGroup(group);
    form.setFieldsValue({
      name: group.name,
      course: group.course,
      teacher: group.teacherId,
      maxStudents: group.maxStudents,
      schedule: group.schedule,
      startDate: dayjs(group.startDate),
      endDate: group.endDate ? dayjs(group.endDate) : null,
      room: group.room,
      price: group.price,
      description: group.description,
      status: group.status
    });
    setModalVisible(true);
  };

  // Guruhni yakunlash
  const handleEndGroup = (group: Group) => {
    Modal.confirm({
      title: 'Guruhni yakunlash',
      content: `Haqiqatan ham "${group.name}" guruhini yakunlamoqchimisiz?`,
      okText: 'Ha, yakunlash',
      cancelText: 'Bekor qilish',
      onOk: () => endGroup(group.id),
    });
  };

  // Yangi guruh modalini ochish
  const handleCreate = () => {
    setEditingGroup(null);
    form.setFieldsValue({
      status: 'upcoming',
      maxStudents: 20,
      price: 200
    });
    setModalVisible(true);
  };

  // Modalni yopish
  const handleModalCancel = () => {
    setModalVisible(false);
    setEditingGroup(null);
    form.resetFields();
  };

  // Statistika ma'lumotlari
  const getStats = () => {
    const total = groups.length;
    const active = groups.filter(g => g.status === 'active').length;
    const completed = groups.filter(g => g.status === 'completed').length;
    const upcoming = groups.filter(g => g.status === 'upcoming').length;
    const totalStudents = groups.reduce((sum, group) => sum + group.studentCount, 0);
    
    return { total, active, completed, upcoming, totalStudents };
  };

  const stats = getStats();

  // Kurslar ro'yxati
  const courseOptions = courses.map(course => ({
    value: course.id,
    label: `${course.name} (${course.duration}) - $${course.price}`
  }));

  // Ustozlar ro'yxati
  const teacherOptions = teachers.map(teacher => ({
    value: teacher.id,
    label: `${teacher.name} - ${teacher.subject}`
  }));

  // Filtrlangan guruhlar
  const filteredGroups = groups.filter(group => {
    const matchesSearch = 
      group.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      group.course?.toLowerCase().includes(searchText.toLowerCase()) ||
      group.teacher?.toLowerCase().includes(searchText.toLowerCase()) ||
      group.room?.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = filterStatus === 'all' || group.status === filterStatus;
    const matchesCourse = filterCourse === 'all' || group.course === filterCourse;

    return matchesSearch && matchesStatus && matchesCourse;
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
      title: 'Guruh Nomi',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Group, b: Group) => a.name?.localeCompare(b.name),
      render: (name: string, record: Group) => (
        <Space direction="vertical" size={0}>
          <div className="font-medium">{name}</div>
          <div className="text-xs text-gray-500">{record.course}</div>
        </Space>
      )
    },
    {
      title: 'Ustoz',
      dataIndex: 'teacher',
      key: 'teacher',
      render: (teacher: string) => (
        <div className="flex items-center">
          <UserOutlined className="mr-1 text-blue-500" />
          {teacher}
        </div>
      )
    },
    {
      title: 'O\'quvchilar',
      key: 'students',
      render: (_: any, record: Group) => (
        <div className="text-center">
          <div className="font-semibold">{record.studentCount}/{record.maxStudents}</div>
          <div className="text-xs text-gray-500">
            <div 
              className="h-1 bg-gray-200 rounded-full mt-1"
              style={{ width: '100%' }}
            >
              <div 
                className="h-1 bg-green-500 rounded-full"
                style={{ 
                  width: `${(record.studentCount / record.maxStudents) * 100}%` 
                }}
              />
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Dars Jadvali',
      dataIndex: 'schedule',
      key: 'schedule',
      ellipsis: true,
      render: (schedule: string) => (
        <Tooltip title={schedule}>
          <div className="flex items-center">
            <CalendarOutlined className="mr-1 text-orange-500" />
            <span>{schedule}</span>
          </div>
        </Tooltip>
      )
    },
    {
      title: 'Xona',
      dataIndex: 'room',
      key: 'room',
      render: (room: string) => (
        <Tag color="blue">{room}</Tag>
      )
    },
    {
      title: 'Narx',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `$${price}`,
      sorter: (a: Group, b: Group) => a.price - b.price
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={
          status === 'active' ? 'green' : 
          status === 'completed' ? 'blue' : 
          status === 'upcoming' ? 'orange' : 
          'red'
        }>
          {status === 'active' ? 'Faol' : 
           status === 'completed' ? 'Yakunlangan' : 
           status === 'upcoming' ? 'Kutilayotgan' : 
           'Bekor qilingan'}
        </Tag>
      )
    },
    {
      title: 'Boshlanish',
      dataIndex: 'startDate',
      key: 'startDate',
      render: (date: string) => new Date(date).toLocaleDateString('uz-UZ'),
      sorter: (a: Group, b: Group) => 
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 180,
      render: (_: any, record: Group) => (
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

          {record.status === 'active' && (
            <Tooltip title="Yakunlash">
              <Button 
                icon={<StopOutlined />} 
                size="small"
                danger
                onClick={() => handleEndGroup(record)}
              />
            </Tooltip>
          )}

          <Popconfirm
            title="Guruhni o'chirish"
            description="Haqiqatan ham bu guruhni o'chirmoqchimisiz?"
            onConfirm={() => deleteGroup(record.id)}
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
            Guruhlar Boshqaruvi
          </h1>
          <p className="text-gray-600">O'quv guruhlarini boshqarish</p>
        </div>
        
        <Space>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={fetchAllGroups}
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
            Yangi Guruh
          </Button>
        </Space>
      </div>

      {/* Statistika */}
      <Row gutter={16} className="mb-6">
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami Guruhlar"
              value={stats.total}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Faol Guruhlar"
              value={stats.active}
              prefix={<PlayCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Yakunlangan"
              value={stats.completed}
              prefix={<StopOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Kutilayotgan"
              value={stats.upcoming}
              prefix={<CalendarOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami O'quvchilar"
              value={stats.totalStudents}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="O'rtacha To'ldirilish"
              value={Math.round(groups.reduce((acc, group) => 
                acc + (group.studentCount / group.maxStudents) * 100, 0) / Math.max(groups.length, 1)
              )}
              suffix="%"
              valueStyle={{ color: '#13c2c2' }}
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
              placeholder="Guruh nomi, kurs, ustoz yoki xona boʻyicha qidirish..."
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
              <Select.Option value="completed">Yakunlangan</Select.Option>
              <Select.Option value="upcoming">Kutilayotgan</Select.Option>
              <Select.Option value="cancelled">Bekor qilingan</Select.Option>
            </Select>

            <Select
              value={filterCourse}
              onChange={setFilterCourse}
              className="w-40"
              placeholder="Kurs"
            >
              <Select.Option value="all">Barcha kurslar</Select.Option>
              {[...new Set(groups.map(g => g.course))].map(course => (
                <Select.Option key={course} value={course}>
                  {course}
                </Select.Option>
              ))}
            </Select>
          </div>
          
          <div className="text-sm text-gray-500">
            Ko'rsatilmoqda: <strong>{filteredGroups.length}</strong> ta guruh
          </div>
        </div>

        <Table
          columns={columns}
          dataSource={filteredGroups}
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
            {editingGroup ? (
              <>
                <EditOutlined className="mr-2 text-blue-500" />
                Guruhni Tahrirlash
              </>
            ) : (
              <>
                <PlusOutlined className="mr-2 text-green-500" />
                Yangi Guruh Yaratish
              </>
            )}
          </div>
        }
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={handleModalCancel}
        width={700}
        confirmLoading={loading}
        okText={editingGroup ? "Yangilash" : "Yaratish"}
        cancelText="Bekor qilish"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Guruh Nomi"
                rules={[{ required: true, message: 'Iltimos guruh nomini kiriting!' }]}
              >
                <Input 
                  placeholder="Frontend dasturlash N131" 
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="course"
                label="Kurs"
                rules={[{ required: true, message: 'Iltimos kurs tanlang!' }]}
              >
                <Select 
                  showSearch
                  placeholder="Kursni tanlang yoki qidiring"
                  size="large"
                  options={courseOptions}
                  onSearch={searchCourses}
                  filterOption={false}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="teacher"
                label="Ustoz"
                rules={[{ required: true, message: 'Iltimos ustoz tanlang!' }]}
              >
                <Select 
                  showSearch
                  placeholder="Ustozni tanlang yoki qidiring"
                  size="large"
                  options={teacherOptions}
                  onSearch={searchTeachers}
                  filterOption={false}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="maxStudents"
                label="Maksimal O'quvchilar Soni"
                rules={[{ required: true, message: "Iltimos o'quvchilar sonini kiriting!" }]}>
                <InputNumber 
                  min={1}
                  max={50}
                  placeholder="20"
                  style={{ width: '100%' }}
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="schedule"
            label="Dars Jadvali"
            rules={[{ required: true, message: 'Iltimos dars jadvalini kiriting!' }]}
          >
            <Input 
              placeholder="Dushanba, Chorshanba, Juma - 18:00-20:00" 
              size="large"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="startDate"
                label="Boshlanish Sanasi"
                rules={[{ required: true, message: 'Iltimos boshlanish sanasini tanlang!' }]}>
                <DatePicker 
                  style={{ width: '100%' }}
                  size="large"
                  format="DD.MM.YYYY"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="endDate"
                label="Tugash Sanasi"
              >
                <DatePicker 
                  style={{ width: '100%' }}
                  size="large"
                  format="DD.MM.YYYY"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="room"
                label="Xona"
                rules={[{ required: true, message: 'Iltimos xona kiriting!' }]}
              >
                <Input 
                  placeholder="A-101" 
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="price"
                label="Narx ($)"
                rules={[{ required: true, message: 'Iltimos narx kiriting!' }]}
              >
                <InputNumber 
                  min={0}
                  placeholder="200"
                  style={{ width: '100%' }}
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="Tavsif"
          >
            <TextArea 
              placeholder="Guruh haqida qo'shimcha ma'lumotlar..." 
              rows={3}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
          >
            <Select size="large" placeholder="Statusni tanlang">
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="upcoming">Kutilayotgan</Select.Option>
              <Select.Option value="completed">Yakunlangan</Select.Option>
              <Select.Option value="cancelled">Bekor qilingan</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Details Modal */}
      <Modal
        title="Guruh Ma'lumotlari"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Yopish
          </Button>
        ]}
        width={700}
      >
        {selectedGroup && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="Guruh Nomi" span={2}>
              {selectedGroup.name}
            </Descriptions.Item>
            <Descriptions.Item label="Kurs">{selectedGroup.course}</Descriptions.Item>
            <Descriptions.Item label="Ustoz">{selectedGroup.teacher}</Descriptions.Item>
            <Descriptions.Item label="O'quvchilar">
              {selectedGroup.studentCount}/{selectedGroup.maxStudents}
            </Descriptions.Item>
            <Descriptions.Item label="Xona">{selectedGroup.room}</Descriptions.Item>
            <Descriptions.Item label="Narx">${selectedGroup.price}</Descriptions.Item>
            <Descriptions.Item label="Dars Jadvali" span={2}>
              {selectedGroup.schedule}
            </Descriptions.Item>
            <Descriptions.Item label="Boshlanish">
              {new Date(selectedGroup.startDate).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
            {selectedGroup.endDate && (
              <Descriptions.Item label="Tugash">
                {new Date(selectedGroup.endDate).toLocaleDateString('uz-UZ')}
              </Descriptions.Item>
            )}
            <Descriptions.Item label="Status">
              <Tag color={
                selectedGroup.status === 'active' ? 'green' : 
                selectedGroup.status === 'completed' ? 'blue' : 
                selectedGroup.status === 'upcoming' ? 'orange' : 
                'red'
              }>
                {selectedGroup.status === 'active' ? 'Faol' : 
                 selectedGroup.status === 'completed' ? 'Yakunlangan' : 
                 selectedGroup.status === 'upcoming' ? 'Kutilayotgan' : 
                 'Bekor qilingan'}
              </Tag>
            </Descriptions.Item>
            {selectedGroup.description && (
              <Descriptions.Item label="Tavsif" span={2}>
                {selectedGroup.description}
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default Groups;