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
  List,
  Badge,
  Alert
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  UserOutlined,
  DollarOutlined,
  CalendarOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  HistoryOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';
import dayjs from 'dayjs';

const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  studentGroup?: string;
  amount: number;
  paymentDate: string;
  paymentType: 'cash' | 'card' | 'transfer';
  month: string;
  status: 'paid' | 'pending' | 'cancelled';
  description?: string;
  createdAt: string;
  createdBy: string;
}

interface DebtorStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
  groupName?: string;
  course?: string;
  totalDebt: number;
  debtMonths: string[];
  lastPaymentDate?: string;
  status: 'active' | 'inactive';
}

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  groupName?: string;
  balance: number;
  status: string;
}

const Payments: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [debtors, setDebtors] = useState<DebtorStudent[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [debtorsLoading, setDebtorsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [debtorsModalVisible, setDebtorsModalVisible] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
  const [searchText, setSearchText] = useState('');
  const [searchStudentText, setSearchStudentText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterMonth, setFilterMonth] = useState<string>(dayjs().format('YYYY-MM'));
  const [filterPaymentType, setFilterPaymentType] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>(dayjs().format('YYYY-MM'));
  const [form] = Form.useForm();
  const axios = useAxios();

  // To'lovlar ro'yxatini olish
  const fetchPayments = async () => {
    setLoading(true);
    try {
      const response = await axios({ 
        url: 'api/payment/payment-student', 
        method: 'GET' 
      });
      setPayments(response.data || []);
    } catch (error: any) {
      console.error('Error fetching payments:', error);
      // Demo ma'lumotlar
      setPayments([
        {
          id: '1',
          studentId: 's1',
          studentName: 'Davron Hasanov',
          studentGroup: 'Frontend dasturlash N131',
          amount: 200,
          paymentDate: '2024-05-15',
          paymentType: 'cash',
          month: '2024-05',
          status: 'paid',
          description: 'May oyi uchun to\'lov',
          createdAt: '2024-05-15',
          createdBy: 'Admin User'
        },
        {
          id: '2',
          studentId: 's2',
          studentName: 'Malika Qodirova',
          studentGroup: 'Backend dasturlash B245',
          amount: 250,
          paymentDate: '2024-05-10',
          paymentType: 'card',
          month: '2024-05',
          status: 'paid',
          description: 'May oyi to\'lovi',
          createdAt: '2024-05-10',
          createdBy: 'Admin User'
        },
        {
          id: '3',
          studentId: 's3',
          studentName: 'Javohir Tursunov',
          studentGroup: 'Frontend dasturlash N131',
          amount: 200,
          paymentDate: '2024-05-20',
          paymentType: 'transfer',
          month: '2024-05',
          status: 'pending',
          description: 'May oyi uchun to\'lov',
          createdAt: '2024-05-20',
          createdBy: 'Manager User'
        },
        {
          id: '4',
          studentId: 's4',
          studentName: 'Sarvar Abdullayev',
          amount: 300,
          paymentDate: '2024-04-25',
          paymentType: 'cash',
          month: '2024-04',
          status: 'cancelled',
          description: 'Bekor qilingan to\'lov',
          createdAt: '2024-04-25',
          createdBy: 'Admin User'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Qarzdor studentlarni olish
  const fetchDebtors = async (month: string) => {
    setDebtorsLoading(true);
    try {
      const response = await axios({ 
        url: `api/payment/get-debtors-student?month=${month}`, 
        method: 'GET' 
      });
      setDebtors(response.data || []);
    } catch (error: any) {
      console.error('Error fetching debtors:', error);
      // Demo ma'lumotlar
      setDebtors([
        {
          id: 's5',
          name: 'Azizbek Karimov',
          email: 'azizbek@example.com',
          phone: '+998901112233',
          groupName: 'Python DSA G78',
          course: 'Python Data Structures',
          totalDebt: 400,
          debtMonths: ['2024-04', '2024-05'],
          lastPaymentDate: '2024-03-20',
          status: 'active'
        },
        {
          id: 's6',
          name: 'Dilnoza Xasanova',
          email: 'dilnoza@example.com',
          phone: '+998904445566',
          groupName: 'Frontend dasturlash N131',
          course: 'Frontend Development',
          totalDebt: 200,
          debtMonths: ['2024-05'],
          lastPaymentDate: '2024-04-15',
          status: 'active'
        },
        {
          id: 's7',
          name: 'Shoxrux Yusupov',
          email: 'shoxrux@example.com',
          phone: '+998907778899',
          groupName: 'Backend dasturlash B245',
          course: 'Backend Development',
          totalDebt: 500,
          debtMonths: ['2024-03', '2024-04', '2024-05'],
          status: 'active'
        }
      ]);
    } finally {
      setDebtorsLoading(false);
    }
  };

  // Studentlarni qidirish
  const searchStudents = async (search: string) => {
    try {
      const response = await axios({ 
        url: `api/payment/search-student?name=${encodeURIComponent(search)}`, 
        method: 'GET' 
      });
      setStudents(response.data || []);
    } catch (error: any) {
      console.error('Error searching students:', error);
      // Demo studentlar
      setStudents([
        {
          id: 's1',
          name: 'Davron Hasanov',
          email: 'davron@example.com',
          phone: '+998901234567',
          groupName: 'Frontend dasturlash N131',
          balance: 0,
          status: 'active'
        },
        {
          id: 's2',
          name: 'Malika Qodirova',
          email: 'malika@example.com',
          phone: '+998907654321',
          groupName: 'Backend dasturlash B245',
          balance: 50,
          status: 'active'
        },
        {
          id: 's3',
          name: 'Javohir Tursunov',
          email: 'javohir@example.com',
          phone: '+998901112233',
          groupName: 'Frontend dasturlash N131',
          balance: -200,
          status: 'active'
        }
      ]);
    }
  };

  useEffect(() => {
    fetchPayments();
    fetchDebtors(selectedMonth);
    searchStudents('');
  }, []);

  useEffect(() => {
    fetchDebtors(selectedMonth);
  }, [selectedMonth]);

  // Yangi to'lov yaratish
  const createPayment = async (values: any) => {
    try {
      const response = await axios({ 
        url: 'api/payment/payment-student', 
        method: 'POST',
        body: values
      });
      message.success('To\'lov muvaffaqiyatli yaratildi!');
      setModalVisible(false);
      form.resetFields();
      fetchPayments();
      fetchDebtors(selectedMonth); // Qarzdorlar ro'yxatini yangilash
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'To\'lov yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // To'lovni tahrirlash
  const updatePayment = async (values: any) => {
    if (!editingPayment) return;
    
    try {
      const response = await axios({ 
        url: `api/payment/payment-student/${editingPayment.id}`, 
        method: 'PUT',
        body: values
      });
      message.success('To\'lov muvaffaqiyatli yangilandi!');
      setModalVisible(false);
      setEditingPayment(null);
      form.resetFields();
      fetchPayments();
      fetchDebtors(selectedMonth);
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'To\'lovni yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // To'lovni o'chirish
  const deletePayment = async (id: string) => {
    try {
      await axios({ 
        url: `api/payment/payment-student/${id}`, 
        method: 'DELETE' 
      });
      message.success('To\'lov muvaffaqiyatli o\'chirildi!');
      fetchPayments();
      fetchDebtors(selectedMonth);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'To\'lovni o\'chirishda xatolik!';
      message.error(errorMessage);
    }
  };

  // To'lov statusini yangilash
  const updatePaymentStatus = async (id: string, status: string) => {
    try {
      await axios({ 
        url: `api/payment/payment-student/${id}/status`, 
        method: 'PATCH',
        body: { status }
      });
      message.success('To\'lov statusi yangilandi!');
      fetchPayments();
      fetchDebtors(selectedMonth);
    } catch (error: any) {
      message.error('Statusni yangilashda xatolik!');
    }
  };

  // Formni topshirish
  const onFinish = async (values: any) => {
    try {
      if (editingPayment) {
        await updatePayment(values);
      } else {
        await createPayment(values);
      }
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Tafsilotlarni ko'rsatish
  const showDetails = (payment: Payment) => {
    setSelectedPayment(payment);
    setDetailModalVisible(true);
  };

  // Tahrirlash modalini ochish
  const handleEdit = (payment: Payment) => {
    setEditingPayment(payment);
    form.setFieldsValue({
      studentId: payment.studentId,
      amount: payment.amount,
      paymentDate: dayjs(payment.paymentDate),
      paymentType: payment.paymentType,
      month: payment.month,
      status: payment.status,
      description: payment.description
    });
    setModalVisible(true);
  };

  // Yangi to'lov modalini ochish
  const handleCreate = () => {
    setEditingPayment(null);
    form.setFieldsValue({
      paymentDate: dayjs(),
      month: dayjs().format('YYYY-MM'),
      paymentType: 'cash',
      status: 'paid',
      amount: 200
    });
    setModalVisible(true);
    searchStudents('');
  };

  // Modalni yopish
  const handleModalCancel = () => {
    setModalVisible(false);
    setDetailModalVisible(false);
    setDebtorsModalVisible(false);
    setEditingPayment(null);
    setSelectedPayment(null);
    form.resetFields();
  };

  // Qarzdorlar modalini ochish
  const showDebtors = () => {
    setDebtorsModalVisible(true);
  };

  // Statistika ma'lumotlari
  const getStats = () => {
    const total = payments.length;
    const paid = payments.filter(p => p.status === 'paid').length;
    const pending = payments.filter(p => p.status === 'pending').length;
    const cancelled = payments.filter(p => p.status === 'cancelled').length;
    const totalAmount = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
    const totalDebt = debtors.reduce((sum, d) => sum + d.totalDebt, 0);
    
    return { total, paid, pending, cancelled, totalAmount, totalDebt };
  };

  const stats = getStats();

  // Studentlar ro'yxati
  const studentOptions = students.map(student => ({
    value: student.id,
    label: `${student.name} - ${student.groupName || 'Guruhsiz'} (Balans: $${student.balance})`
  }));

  // Filtrlangan to'lovlar
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.studentName?.toLowerCase().includes(searchText.toLowerCase()) ||
      payment.studentGroup?.toLowerCase().includes(searchText.toLowerCase()) ||
      payment.description?.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    const matchesMonth = filterMonth === 'all' || payment.month === filterMonth;
    const matchesPaymentType = filterPaymentType === 'all' || payment.paymentType === filterPaymentType;

    return matchesSearch && matchesStatus && matchesMonth && matchesPaymentType;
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
      dataIndex: 'studentName',
      key: 'studentName',
      sorter: (a: Payment, b: Payment) => a.studentName?.localeCompare(b.studentName),
      render: (name: string, record: Payment) => (
        <Space direction="vertical" size={0}>
          <div className="font-medium flex items-center">
            <UserOutlined className="mr-2 text-blue-500" />
            {name}
          </div>
          {record.studentGroup && (
            <div className="text-xs text-gray-500">{record.studentGroup}</div>
          )}
        </Space>
      )
    },
    {
      title: 'Miqdor',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => (
        <div className="font-semibold text-green-600">
          <DollarOutlined className="mr-1" />
          {amount.toLocaleString()}
        </div>
      ),
      sorter: (a: Payment, b: Payment) => a.amount - b.amount
    },
    {
      title: 'To\'lov Turi',
      dataIndex: 'paymentType',
      key: 'paymentType',
      render: (type: string) => (
        <Tag color={
          type === 'cash' ? 'green' : 
          type === 'card' ? 'blue' : 
          'orange'
        }>
          {type === 'cash' ? 'Naqd' : 
           type === 'card' ? 'Karta' : 
           'O\'tkazma'}
        </Tag>
      )
    },
    {
      title: 'Oy',
      dataIndex: 'month',
      key: 'month',
      render: (month: string) => dayjs(month).format('MMMM YYYY'),
      sorter: (a: Payment, b: Payment) => a.month.localeCompare(b.month)
    },
    {
      title: 'To\'lov Sanasi',
      dataIndex: 'paymentDate',
      key: 'paymentDate',
      render: (date: string) => new Date(date).toLocaleDateString('uz-UZ'),
      sorter: (a: Payment, b: Payment) => 
        new Date(a.paymentDate).getTime() - new Date(b.paymentDate).getTime()
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: Payment) => (
        <Space>
          <Tag color={
            status === 'paid' ? 'green' : 
            status === 'pending' ? 'orange' : 
            'red'
          } icon={
            status === 'paid' ? <CheckCircleOutlined /> :
            status === 'pending' ? <ExclamationCircleOutlined /> :
            <CloseCircleOutlined />
          }>
            {status === 'paid' ? 'To\'langan' : 
             status === 'pending' ? 'Kutilmoqda' : 
             'Bekor qilingan'}
          </Tag>
          {status === 'pending' && (
            <Tooltip title="To'langan qilish">
              <Button 
                size="small" 
                type="primary"
                onClick={() => updatePaymentStatus(record.id, 'paid')}
              >
                Tasdiqlash
              </Button>
            </Tooltip>
          )}
        </Space>
      )
    },
    {
      title: 'Yaratgan',
      dataIndex: 'createdBy',
      key: 'createdBy',
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 150,
      render: (_: any, record: Payment) => (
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

          <Popconfirm
            title="To'lovni o'chirish"
            description="Haqiqatan ham bu to'lovni o'chirmoqchimisiz?"
            onConfirm={() => deletePayment(record.id)}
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

  // Oylar ro'yxati
  const months = [];
  for (let i = -6; i <= 0; i++) {
    const month = dayjs().add(i, 'month').format('YYYY-MM');
    months.push({
      value: month,
      label: dayjs(month).format('MMMM YYYY')
    });
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <DollarOutlined className="mr-2 text-green-500" />
            To'lovlar va Qarzdorlar Boshqaruvi
          </h1>
          <p className="text-gray-600">Studentlarning to'lovlari va qarzlarini boshqarish</p>
        </div>
        
        <Space>
          <Button 
            icon={<TeamOutlined />}
            onClick={showDebtors}
            type="dashed"
          >
            Qarzdorlar ({debtors.length})
          </Button>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={() => {
              fetchPayments();
              fetchDebtors(selectedMonth);
            }}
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
            Yangi To'lov
          </Button>
        </Space>
      </div>

      {/* Statistika */}
      <Row gutter={16} className="mb-6">
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami To'lovlar"
              value={stats.total}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="To'langan"
              value={stats.paid}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Kutilayotgan"
              value={stats.pending}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami Summa"
              value={stats.totalAmount}
              prefix="$"
              valueStyle={{ color: '#13c2c2' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami Qarz"
              value={stats.totalDebt}
              prefix="$"
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Qarzdorlar"
              value={debtors.length}
              prefix={<TeamOutlined />}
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
              placeholder="Student, guruh yoki tavsif boʻyicha qidirish..."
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
              <Select.Option value="paid">To'langan</Select.Option>
              <Select.Option value="pending">Kutilayotgan</Select.Option>
              <Select.Option value="cancelled">Bekor qilingan</Select.Option>
            </Select>

            <Select
              value={filterMonth}
              onChange={setFilterMonth}
              className="w-40"
              placeholder="Oy"
            >
              <Select.Option value="all">Barcha oylar</Select.Option>
              {months.map(month => (
                <Select.Option key={month.value} value={month.value}>
                  {month.label}
                </Select.Option>
              ))}
            </Select>

            <Select
              value={filterPaymentType}
              onChange={setFilterPaymentType}
              className="w-40"
              placeholder="To'lov turi"
            >
              <Select.Option value="all">Barcha turlar</Select.Option>
              <Select.Option value="cash">Naqd</Select.Option>
              <Select.Option value="card">Karta</Select.Option>
              <Select.Option value="transfer">O'tkazma</Select.Option>
            </Select>
          </div>
          
          <div className="text-sm text-gray-500">
            Ko'rsatilmoqda: <strong>{filteredPayments.length}</strong> ta to'lov
          </div>
        </div>

        <Table
          columns={columns}
          dataSource={filteredPayments}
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
          scroll={{ x: 1500 }}
          size="middle"
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={
          <div className="flex items-center">
            {editingPayment ? (
              <>
                <EditOutlined className="mr-2 text-blue-500" />
                To'lovni Tahrirlash
              </>
            ) : (
              <>
                <PlusOutlined className="mr-2 text-green-500" />
                Yangi To'lov Yaratish
              </>
            )}
          </div>
        }
        open={modalVisible}
        onOk={() => form.submit()}
        onCancel={handleModalCancel}
        width={600}
        confirmLoading={loading}
        okText={editingPayment ? "Yangilash" : "Yaratish"}
        cancelText="Bekor qilish"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
        >
          {!editingPayment && (
            <Form.Item
              name="studentId"
              label="Student"
              rules={[{ required: true, message: 'Iltimos student tanlang!' }]}
            >
              <Select 
                showSearch
                placeholder="Studentni tanlang yoki qidiring"
                size="large"
                options={studentOptions}
                onSearch={searchStudents}
                filterOption={false}
              />
            </Form.Item>
          )}

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="amount"
                label="To'lov Miqdori ($)"
                rules={[{ required: true, message: 'Iltimos to\'lov miqdorini kiriting!' }]}
              >
                <InputNumber 
                  min={1}
                  placeholder="200"
                  style={{ width: '100%' }}
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="paymentType"
                label="To'lov Turi"
                rules={[{ required: true, message: 'Iltimos to\'lov turini tanlang!' }]}
              >
                <Select size="large" placeholder="To'lov turi">
                  <Select.Option value="cash">Naqd</Select.Option>
                  <Select.Option value="card">Karta</Select.Option>
                  <Select.Option value="transfer">O'tkazma</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="paymentDate"
                label="To'lov Sanasi"
                rules={[{ required: true, message: 'Iltimos to\'lov sanasini tanlang!' }]}
              >
                <DatePicker 
                  style={{ width: '100%' }}
                  size="large"
                  format="DD.MM.YYYY"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="month"
                label="Oy"
                rules={[{ required: true, message: 'Iltimos oy tanlang!' }]}
              >
                <Select size="large" placeholder="Oy">
                  {months.map(month => (
                    <Select.Option key={month.value} value={month.value}>
                      {month.label}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="Tavsif"
          >
            <TextArea 
              placeholder="To'lov haqida qo'shimcha ma'lumotlar..." 
              rows={3}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
          >
            <Select size="large" placeholder="Status">
              <Select.Option value="paid">To'langan</Select.Option>
              <Select.Option value="pending">Kutilayotgan</Select.Option>
              <Select.Option value="cancelled">Bekor qilingan</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Payment Details Modal */}
      <Modal
        title="To'lov Ma'lumotlari"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Yopish
          </Button>
        ]}
        width={600}
      >
        {selectedPayment && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="Student" span={2}>
              {selectedPayment.studentName}
            </Descriptions.Item>
            <Descriptions.Item label="Guruh">{selectedPayment.studentGroup || '-'}</Descriptions.Item>
            <Descriptions.Item label="Miqdor">${selectedPayment.amount}</Descriptions.Item>
            <Descriptions.Item label="To'lov Turi">
              <Tag color={
                selectedPayment.paymentType === 'cash' ? 'green' : 
                selectedPayment.paymentType === 'card' ? 'blue' : 
                'orange'
              }>
                {selectedPayment.paymentType === 'cash' ? 'Naqd' : 
                 selectedPayment.paymentType === 'card' ? 'Karta' : 
                 'O\'tkazma'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Oy">
              {dayjs(selectedPayment.month).format('MMMM YYYY')}
            </Descriptions.Item>
            <Descriptions.Item label="To'lov Sanasi">
              {new Date(selectedPayment.paymentDate).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={
                selectedPayment.status === 'paid' ? 'green' : 
                selectedPayment.status === 'pending' ? 'orange' : 
                'red'
              }>
                {selectedPayment.status === 'paid' ? 'To\'langan' : 
                 selectedPayment.status === 'pending' ? 'Kutilmoqda' : 
                 'Bekor qilingan'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Yaratgan">{selectedPayment.createdBy}</Descriptions.Item>
            <Descriptions.Item label="Yaratilgan">
              {new Date(selectedPayment.createdAt).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
            {selectedPayment.description && (
              <Descriptions.Item label="Tavsif" span={2}>
                {selectedPayment.description}
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>

      {/* Debtors Modal */}
      <Modal
        title={
          <div className="flex items-center">
            <ExclamationCircleOutlined className="mr-2 text-red-500" />
            Qarzdor Studentlar ({dayjs(selectedMonth).format('MMMM YYYY')})
          </div>
        }
        open={debtorsModalVisible}
        onCancel={handleModalCancel}
        width={800}
        footer={[
          <Select
            key="month-select"
            value={selectedMonth}
            onChange={setSelectedMonth}
            style={{ width: 200, marginRight: 'auto' }}
          >
            {months.map(month => (
              <Select.Option key={month.value} value={month.value}>
                {month.label}
              </Select.Option>
            ))}
          </Select>,
          <Button key="close" onClick={handleModalCancel}>
            Yopish
          </Button>
        ]}
      >
        <Alert
          message={`${debtors.length} ta qarzdor student topildi`}
          description={`Jami qarz miqdori: $${stats.totalDebt.toLocaleString()}`}
          type="warning"
          showIcon
          className="mb-4"
        />

        <List
          loading={debtorsLoading}
          dataSource={debtors}
          renderItem={(debtor: DebtorStudent) => (
            <List.Item
              actions={[
                <Button 
                  key="pay" 
                  type="primary" 
                  size="small"
                  onClick={() => {
                    setEditingPayment(null);
                    form.setFieldsValue({
                      studentId: debtor.id,
                      amount: 200, // Default amount
                      paymentDate: dayjs(),
                      month: selectedMonth,
                      paymentType: 'cash',
                      status: 'paid'
                    });
                    setModalVisible(true);
                    setDebtorsModalVisible(false);
                  }}
                >
                  To'lov Qilish
                </Button>
              ]}
            >
              <List.Item.Meta
                avatar={<UserOutlined className="text-red-500" />}
                title={
                  <Space>
                    <span>{debtor.name}</span>
                    <Badge count={debtor.debtMonths.length} showZero={false} />
                  </Space>
                }
                description={
                  <Space direction="vertical" size={0}>
                    <div>{debtor.email} • {debtor.phone}</div>
                    <div>{debtor.groupName} - {debtor.course}</div>
                    <div className="text-red-600 font-semibold">
                      Jami qarz: ${debtor.totalDebt}
                    </div>
                    <div className="text-sm text-gray-500">
                      Qarz oylari: {debtor.debtMonths.map(m => dayjs(m).format('MM/YY')).join(', ')}
                    </div>
                    {debtor.lastPaymentDate && (
                      <div className="text-sm text-gray-500">
                        Oxirgi to'lov: {new Date(debtor.lastPaymentDate).toLocaleDateString('uz-UZ')}
                      </div>
                    )}
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Modal>
    </div>
  );
};

export default Payments;