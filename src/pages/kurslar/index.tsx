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
  InputNumber,
  Switch,
  Divider,
  Tabs
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  BookOutlined,
  FolderOutlined,
  PauseCircleOutlined,
  PlayCircleOutlined,
  FireOutlined,
  StarOutlined,
  TagOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';

const { Option } = Select;
const { TextArea } = Input;
const { TabPane } = Tabs;

interface Course {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryId: string;
  duration: string;
  price: number;
  originalPrice?: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  status: 'active' | 'inactive';
  is_freeze: boolean;
  studentsCount: number;
  rating?: number;
  requirements?: string[];
  whatYouLearn?: string[];
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: string;
  name: string;
  description?: string;
  courseCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [showFrozen, setShowFrozen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('courses');
  const [courseForm] = Form.useForm();
  const [categoryForm] = Form.useForm();
  const axios = useAxios();

  // Kurslarni olish
  const fetchCourses = async (is_freeze?: boolean) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (is_freeze !== undefined) {
        params.append('is_freeze', is_freeze.toString());
      }
      
      const response = await axios({ 
        url: `api/course/get-courses?${params.toString()}`, 
        method: 'GET' 
      });
      setCourses(response.data || []);
    } catch (error: any) {
      console.error('Error fetching courses:', error);
      // Demo ma'lumotlar
      setCourses([
        {
          id: '1',
          name: 'Frontend Development',
          description: 'Modern frontend dasturlash: React, Vue, Angular',
          category: 'Web Development',
          categoryId: 'cat1',
          duration: '6 oy',
          price: 200,
          originalPrice: 250,
          level: 'beginner',
          status: 'active',
          is_freeze: false,
          studentsCount: 45,
          rating: 4.8,
          requirements: ['HTML asoslari', 'CSS asoslari', 'JavaScript asoslari'],
          whatYouLearn: ['React.js', 'Vue.js', 'State Management', 'API Integration'],
          createdAt: '2024-01-15',
          updatedAt: '2024-05-20'
        },
        {
          id: '2',
          name: 'Backend Development',
          description: 'Node.js, Express, MongoDB va ma\'lumotlar bazasi',
          category: 'Web Development',
          categoryId: 'cat1',
          duration: '6 oy',
          price: 250,
          level: 'intermediate',
          status: 'active',
          is_freeze: false,
          studentsCount: 32,
          rating: 4.7,
          requirements: ['JavaScript asoslari', 'HTTP asoslari'],
          whatYouLearn: ['Node.js', 'Express.js', 'MongoDB', 'REST API'],
          createdAt: '2024-02-01',
          updatedAt: '2024-05-18'
        },
        {
          id: '3',
          name: 'Data Science',
          description: 'Python, Machine Learning va Data Analysis',
          category: 'Data Science',
          categoryId: 'cat2',
          duration: '8 oy',
          price: 350,
          originalPrice: 400,
          level: 'advanced',
          status: 'active',
          is_freeze: true,
          studentsCount: 18,
          rating: 4.9,
          requirements: ['Python asoslari', 'Matematika asoslari'],
          whatYouLearn: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
          createdAt: '2024-03-10',
          updatedAt: '2024-05-15'
        },
        {
          id: '4',
          name: 'Mobile Development',
          description: 'React Native va Flutter bilan mobil dasturlash',
          category: 'Mobile Development',
          categoryId: 'cat3',
          duration: '7 oy',
          price: 300,
          level: 'intermediate',
          status: 'inactive',
          is_freeze: false,
          studentsCount: 0,
          rating: 0,
          requirements: ['JavaScript asoslari', 'React asoslari'],
          whatYouLearn: ['React Native', 'Flutter', 'Mobile UI/UX'],
          createdAt: '2024-04-05',
          updatedAt: '2024-05-10'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Kategoriyalarni olish
  const fetchCategories = async () => {
    setCategoriesLoading(true);
    try {
      // Kategoriyalar uchun API bo'lmasa, kurslardan kategoriyalarni olamiz
      const uniqueCategories = [...new Set(courses.map(course => course.category))];
      const categoriesData: Category[] = uniqueCategories.map((category, index) => ({
        id: `cat${index + 1}`,
        name: category,
        description: `${category} bo'yicha kurslar`,
        courseCount: courses.filter(c => c.category === category).length,
        status: 'active',
        createdAt: '2024-01-01'
      }));
      setCategories(categoriesData);
    } catch (error: any) {
      console.error('Error fetching categories:', error);
      // Demo kategoriyalar
      setCategories([
        {
          id: 'cat1',
          name: 'Web Development',
          description: 'Web dasturlash va dizayn kurslari',
          courseCount: 2,
          status: 'active',
          createdAt: '2024-01-01'
        },
        {
          id: 'cat2',
          name: 'Data Science',
          description: 'Ma\'lumotlar ilmi va machine learning',
          courseCount: 1,
          status: 'active',
          createdAt: '2024-02-01'
        },
        {
          id: 'cat3',
          name: 'Mobile Development',
          description: 'Mobil ilovalar yaratish',
          courseCount: 1,
          status: 'active',
          createdAt: '2024-03-01'
        }
      ]);
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses(showFrozen);
  }, [showFrozen]);

  useEffect(() => {
    if (courses.length > 0) {
      fetchCategories();
    }
  }, [courses]);

  // Yangi kurs yaratish
  const createCourse = async (values: any) => {
    try {
      const response = await axios({ 
        url: 'api/course/create-course', 
        method: 'POST',
        body: values
      });
      message.success('Kurs muvaffaqiyatli yaratildi!');
      setModalVisible(false);
      courseForm.resetFields();
      fetchCourses(showFrozen);
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Kurs yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Kursni tahrirlash
  const updateCourse = async (values: any) => {
    if (!editingCourse) return;
    
    try {
      const response = await axios({ 
        url: `api/course/edit-course/${editingCourse.id}`, 
        method: 'PUT',
        body: values
      });
      message.success('Kurs muvaffaqiyatli yangilandi!');
      setModalVisible(false);
      setEditingCourse(null);
      courseForm.resetFields();
      fetchCourses(showFrozen);
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Kursni yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Kursni muzlatish
  const freezeCourse = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/course/freeze-course/${id}`, 
        method: 'PUT' 
      });
      message.success('Kurs muvaffaqiyatli muzlatildi!');
      fetchCourses(showFrozen);
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Kursni muzlatishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Kursni muzlatishdan chiqarish
  const unfreezeCourse = async (id: string) => {
    try {
      const response = await axios({ 
        url: `api/course/unfreeze-course/${id}`, 
        method: 'PUT' 
      });
      message.success('Kurs muvaffaqiyatli faollashtirildi!');
      fetchCourses(showFrozen);
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Kursni faollashtirishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Kursni o'chirish
  const deleteCourse = async (id: string) => {
    try {
      await axios({ 
        url: `api/course/delete-course/${id}`, 
        method: 'DELETE' 
      });
      message.success('Kurs muvaffaqiyatli o\'chirildi!');
      fetchCourses(showFrozen);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Kursni o\'chirishda xatolik!';
      message.error(errorMessage);
    }
  };

  // Yangi kategoriya yaratish
  const createCategory = async (values: any) => {
    try {
      const response = await axios({ 
        url: 'api/course/create-category', 
        method: 'POST',
        body: values
      });
      message.success('Kategoriya muvaffaqiyatli yaratildi!');
      setCategoryModalVisible(false);
      categoryForm.resetFields();
      fetchCategories();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Kategoriya yaratishda xatolik!';
      message.error(errorMessage);
      throw error;
    }
  };

  // Formni topshirish
  const onCourseFinish = async (values: any) => {
    try {
      if (editingCourse) {
        await updateCourse(values);
      } else {
        await createCourse(values);
      }
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  const onCategoryFinish = async (values: any) => {
    try {
      if (editingCategory) {
        // Kategoriyani tahrirlash logikasi
        await axios({ 
          url: `api/course/update-category/${editingCategory.id}`, 
          method: 'PUT',
          body: values
        });
        message.success('Kategoriya muvaffaqiyatli yangilandi!');
      } else {
        await createCategory(values);
      }
      setCategoryModalVisible(false);
      setEditingCategory(null);
      categoryForm.resetFields();
      fetchCategories();
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Tafsilotlarni ko'rsatish
  const showDetails = (course: Course) => {
    setSelectedCourse(course);
    setDetailModalVisible(true);
  };

  // Tahrirlash modalini ochish
  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    courseForm.setFieldsValue({
      name: course.name,
      description: course.description,
      category: course.categoryId,
      duration: course.duration,
      price: course.price,
      originalPrice: course.originalPrice,
      level: course.level,
      status: course.status,
      requirements: course.requirements?.join('\n'),
      whatYouLearn: course.whatYouLearn?.join('\n')
    });
    setModalVisible(true);
  };

  // Kategoriyani tahrirlash
  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    categoryForm.setFieldsValue({
      name: category.name,
      description: category.description,
      status: category.status
    });
    setCategoryModalVisible(true);
  };

  // Yangi kurs modalini ochish
  const handleCreateCourse = () => {
    setEditingCourse(null);
    courseForm.setFieldsValue({
      status: 'active',
      level: 'beginner',
      price: 200
    });
    setModalVisible(true);
  };

  // Yangi kategoriya modalini ochish
  const handleCreateCategory = () => {
    setEditingCategory(null);
    categoryForm.setFieldsValue({
      status: 'active'
    });
    setCategoryModalVisible(true);
  };

  // Modalni yopish
  const handleModalCancel = () => {
    setModalVisible(false);
    setCategoryModalVisible(false);
    setDetailModalVisible(false);
    setEditingCourse(null);
    setEditingCategory(null);
    setSelectedCourse(null);
    courseForm.resetFields();
    categoryForm.resetFields();
  };

  // Statistika ma'lumotlari
  const getStats = () => {
    const total = courses.length;
    const active = courses.filter(c => c.status === 'active').length;
    const frozen = courses.filter(c => c.is_freeze).length;
    const totalStudents = courses.reduce((sum, course) => sum + course.studentsCount, 0);
    const totalRevenue = courses.reduce((sum, course) => sum + (course.price * course.studentsCount), 0);
    const categoriesCount = categories.length;
    
    return { total, active, frozen, totalStudents, totalRevenue, categoriesCount };
  };

  const stats = getStats();

  // Kategoriya opsiyalari
  const categoryOptions = categories.map(category => ({
    value: category.id,
    label: category.name
  }));

  // Filtrlangan kurslar
  const filteredCourses = courses.filter(course => {
    const matchesSearch = 
      course.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchText.toLowerCase()) ||
      course.category?.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = filterStatus === 'all' || course.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || course.categoryId === filterCategory;
    const matchesLevel = filterLevel === 'all' || course.level === filterLevel;

    return matchesSearch && matchesStatus && matchesCategory && matchesLevel;
  });

  const courseColumns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id: string) => `#${id?.toString().slice(-4) || '0000'}`
    },
    {
      title: 'Kurs Nomi',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Course, b: Course) => a.name?.localeCompare(b.name),
      render: (name: string, record: Course) => (
        <Space direction="vertical" size={0}>
          <div className="font-medium flex items-center">
            <BookOutlined className="mr-2 text-blue-500" />
            {name}
            {record.is_freeze && (
              <PauseCircleOutlined className="ml-2 text-orange-500" />
            )}
          </div>
          <div className="text-xs text-gray-500">{record.category}</div>
        </Space>
      )
    },
    {
      title: 'Davomiylik',
      dataIndex: 'duration',
      key: 'duration',
    },
    {
      title: 'Narx',
      dataIndex: 'price',
      key: 'price',
      render: (price: number, record: Course) => (
        <Space direction="vertical" size={0}>
          <div className="font-semibold text-green-600">${price}</div>
          {record.originalPrice && (
            <div className="text-xs text-gray-500 line-through">${record.originalPrice}</div>
          )}
        </Space>
      ),
      sorter: (a: Course, b: Course) => a.price - b.price
    },
    {
      title: 'Daraja',
      dataIndex: 'level',
      key: 'level',
      render: (level: string) => (
        <Tag color={
          level === 'beginner' ? 'green' : 
          level === 'intermediate' ? 'blue' : 
          'red'
        }>
          {level === 'beginner' ? 'Boshlang\'ich' : 
           level === 'intermediate' ? 'O\'rta' : 
           'Murakkab'}
        </Tag>
      )
    },
    {
      title: 'O\'quvchilar',
      dataIndex: 'studentsCount',
      key: 'studentsCount',
      render: (count: number) => (
        <div className="text-center">
          <div className="font-semibold">{count}</div>
        </div>
      ),
      sorter: (a: Course, b: Course) => a.studentsCount - b.studentsCount
    },
    {
      title: 'Reyting',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => rating ? (
        <div className="flex items-center">
          <StarOutlined className="text-yellow-500 mr-1" />
          <span>{rating}</span>
        </div>
      ) : '-'
    },
    {
      title: 'Status',
      key: 'status',
      render: (_: any, record: Course) => (
        <Space direction="vertical" size={4}>
          <Tag color={record.status === 'active' ? 'green' : 'red'}>
            {record.status === 'active' ? 'Faol' : 'Nofaol'}
          </Tag>
          {record.is_freeze && (
            <Tag color="orange" icon={<PauseCircleOutlined />}>
              Muzlatilgan
            </Tag>
          )}
        </Space>
      )
    },
    {
      title: 'Amallar',
      key: 'actions',
      fixed: 'right' as const,
      width: 200,
      render: (_: any, record: Course) => (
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
              onClick={() => handleEditCourse(record)}
            />
          </Tooltip>

          {record.is_freeze ? (
            <Tooltip title="Faollashtirish">
              <Button 
                icon={<PlayCircleOutlined />} 
                size="small"
                type="primary"
                onClick={() => unfreezeCourse(record.id)}
              />
            </Tooltip>
          ) : (
            <Tooltip title="Muzlatish">
              <Button 
                icon={<PauseCircleOutlined />} 
                size="small"
                onClick={() => freezeCourse(record.id)}
              />
            </Tooltip>
          )}

          <Popconfirm
            title="Kursni o'chirish"
            description="Haqiqatan ham bu kursni o'chirmoqchimisiz?"
            onConfirm={() => deleteCourse(record.id)}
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

  const categoryColumns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id: string) => `#${id?.toString().slice(-4) || '0000'}`
    },
    {
      title: 'Kategoriya Nomi',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <div className="flex items-center">
          <FolderOutlined className="mr-2 text-blue-500" />
          {name}
        </div>
      )
    },
    {
      title: 'Tavsif',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true
    },
    {
      title: 'Kurslar Soni',
      dataIndex: 'courseCount',
      key: 'courseCount',
      render: (count: number) => (
        <Tag color="blue">{count} ta</Tag>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? 'Faol' : 'Nofaol'}
        </Tag>
      )
    },
    {
      title: 'Amallar',
      key: 'actions',
      width: 120,
      render: (_: any, record: Category) => (
        <Space size="small">
          <Tooltip title="Tahrirlash">
            <Button 
              icon={<EditOutlined />} 
              size="small"
              type="primary"
              ghost
              onClick={() => handleEditCategory(record)}
            />
          </Tooltip>

          <Popconfirm
            title="Kategoriyani o'chirish"
            description="Haqiqatan ham bu kategoriyani o'chirmoqchimisiz?"
            onConfirm={() => {/* Delete category logic */}}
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
            <BookOutlined className="mr-2 text-blue-500" />
            Kurslar va Kategoriyalar Boshqaruvi
          </h1>
          <p className="text-gray-600">O'quv kurslari va kategoriyalarini boshqarish</p>
        </div>
        
        <Space>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={() => {
              fetchCourses(showFrozen);
              fetchCategories();
            }}
            loading={loading}
          >
            Yangilash
          </Button>
          {activeTab === 'courses' ? (
            <Button 
              type="primary" 
              icon={<PlusOutlined />} 
              size="large"
              onClick={handleCreateCourse}
            >
              Yangi Kurs
            </Button>
          ) : (
            <Button 
              type="primary" 
              icon={<PlusOutlined />} 
              size="large"
              onClick={handleCreateCategory}
            >
              Yangi Kategoriya
            </Button>
          )}
        </Space>
      </div>

      {/* Statistika */}
      <Row gutter={16} className="mb-6">
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami Kurslar"
              value={stats.total}
              prefix={<BookOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Faol Kurslar"
              value={stats.active}
              prefix={<PlayCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Muzlatilgan"
              value={stats.frozen}
              prefix={<PauseCircleOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Jami O'quvchilar"
              value={stats.totalStudents}
              // prefix={<TeamOutlined />}
              // valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Daromad ($)"
              value={stats.totalRevenue}
              // prefix={<DollarOutlined />}
              // valueStyle={{ color: '#13c2c2' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic
              title="Kategoriyalar"
              value={stats.categoriesCount}
              prefix={<FolderOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Card 
        className="shadow-sm border-0"
        bodyStyle={{ padding: '16px' }}
      >
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="Kurslar" key="courses">
            <div className="mb-4 flex justify-between items-center">
              <div className="flex space-x-4">
                <Input
                  placeholder="Kurs nomi, tavsif yoki kategoriya boʻyicha qidirish..."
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
                </Select>

                <Select
                  value={filterCategory}
                  onChange={setFilterCategory}
                  className="w-40"
                  placeholder="Kategoriya"
                >
                  <Select.Option value="all">Barcha kategoriyalar</Select.Option>
                  {categories.map(category => (
                    <Select.Option key={category.id} value={category.id}>
                      {category.name}
                    </Select.Option>
                  ))}
                </Select>

                <Select
                  value={filterLevel}
                  onChange={setFilterLevel}
                  className="w-40"
                  placeholder="Daraja"
                >
                  <Select.Option value="all">Barcha darajalar</Select.Option>
                  <Select.Option value="beginner">Boshlang'ich</Select.Option>
                  <Select.Option value="intermediate">O'rta</Select.Option>
                  <Select.Option value="advanced">Murakkab</Select.Option>
                </Select>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={showFrozen}
                    onChange={setShowFrozen}
                  />
                  <span className="text-sm">Muzlatilganlarni ko'rsatish</span>
                </div>
              </div>
              
              <div className="text-sm text-gray-500">
                Ko'rsatilmoqda: <strong>{filteredCourses.length}</strong> ta kurs
              </div>
            </div>

            <Table
              columns={courseColumns}
              dataSource={filteredCourses}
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
          </TabPane>

          <TabPane tab="Kategoriyalar" key="categories">
            <div className="mb-4 flex justify-between items-center">
              <div className="text-sm text-gray-500">
                Jami: <strong>{categories.length}</strong> ta kategoriya
              </div>
            </div>

            <Table
              columns={categoryColumns}
              dataSource={categories}
              loading={categoriesLoading}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
              }}
              size="middle"
            />
          </TabPane>
        </Tabs>
      </Card>

      {/* Course Create/Edit Modal */}
      <Modal
        title={
          <div className="flex items-center">
            {editingCourse ? (
              <>
                <EditOutlined className="mr-2 text-blue-500" />
                Kursni Tahrirlash
              </>
            ) : (
              <>
                <PlusOutlined className="mr-2 text-green-500" />
                Yangi Kurs Yaratish
              </>
            )}
          </div>
        }
        open={modalVisible}
        onOk={() => courseForm.submit()}
        onCancel={handleModalCancel}
        width={700}
        confirmLoading={loading}
        okText={editingCourse ? "Yangilash" : "Yaratish"}
        cancelText="Bekor qilish"
      >
        <Form
          form={courseForm}
          layout="vertical"
          onFinish={onCourseFinish}
          requiredMark="optional"
        >
          <Form.Item
            name="name"
            label="Kurs Nomi"
            rules={[{ required: true, message: 'Iltimos kurs nomini kiriting!' }]}
          >
            <Input 
              placeholder="Kurs nomini kiriting" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="description"
            label="Kurs Tavsifi"
            rules={[{ required: true, message: 'Iltimos kurs tavsifini kiriting!' }]}
          >
            <TextArea 
              placeholder="Kurs haqida batafsil ma'lumot..." 
              rows={3}
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="category"
                label="Kategoriya"
                rules={[{ required: true, message: 'Iltimos kategoriya tanlang!' }]}
              >
                <Select 
                  placeholder="Kategoriyani tanlang"
                  size="large"
                  options={categoryOptions}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="duration"
                label="Davomiylik"
                rules={[{ required: true, message: 'Iltimos davomiylik kiriting!' }]}
              >
                <Input 
                  placeholder="6 oy" 
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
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
            <Col span={8}>
              <Form.Item
                name="originalPrice"
                label="Asl Narx ($)"
              >
                <InputNumber 
                  min={0}
                  placeholder="250"
                  style={{ width: '100%' }}
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="level"
                label="Daraja"
                rules={[{ required: true, message: 'Iltimos daraja tanlang!' }]}
              >
                <Select size="large" placeholder="Daraja">
                  <Select.Option value="beginner">Boshlang'ich</Select.Option>
                  <Select.Option value="intermediate">O'rta</Select.Option>
                  <Select.Option value="advanced">Murakkab</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="requirements"
            label="Talablar (har biri yangi qatorda)"
          >
            <TextArea 
              placeholder="Kurs uchun talablar...
HTML asoslari
CSS asoslari
JavaScript asoslari" 
              rows={3}
            />
          </Form.Item>

          <Form.Item
            name="whatYouLearn"
            label="O'rganasiz (har biri yangi qatorda)"
          >
            <TextArea 
              placeholder="Kurs davomida nimalarni o'rganasiz...
React.js asoslari
State Management
API Integration" 
              rows={3}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
          >
            <Select size="large" placeholder="Status">
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="inactive">Nofaol</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Category Create/Edit Modal */}
      <Modal
        title={
          <div className="flex items-center">
            {editingCategory ? (
              <>
                <EditOutlined className="mr-2 text-blue-500" />
                Kategoriyani Tahrirlash
              </>
            ) : (
              <>
                <PlusOutlined className="mr-2 text-green-500" />
                Yangi Kategoriya Yaratish
              </>
            )}
          </div>
        }
        open={categoryModalVisible}
        onOk={() => categoryForm.submit()}
        onCancel={handleModalCancel}
        width={500}
        confirmLoading={categoriesLoading}
        okText={editingCategory ? "Yangilash" : "Yaratish"}
        cancelText="Bekor qilish"
      >
        <Form
          form={categoryForm}
          layout="vertical"
          onFinish={onCategoryFinish}
          requiredMark="optional"
        >
          <Form.Item
            name="name"
            label="Kategoriya Nomi"
            rules={[{ required: true, message: 'Iltimos kategoriya nomini kiriting!' }]}
          >
            <Input 
              placeholder="Kategoriya nomini kiriting" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="description"
            label="Kategoriya Tavsifi"
          >
            <TextArea 
              placeholder="Kategoriya haqida qisqacha ma'lumot..." 
              rows={3}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Iltimos status tanlang!' }]}
          >
            <Select size="large" placeholder="Status">
              <Select.Option value="active">Faol</Select.Option>
              <Select.Option value="inactive">Nofaol</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Course Details Modal */}
      <Modal
        title="Kurs Ma'lumotlari"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Yopish
          </Button>
        ]}
        width={700}
      >
        {selectedCourse && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="Kurs Nomi" span={2}>
              {selectedCourse.name}
            </Descriptions.Item>
            <Descriptions.Item label="Kategoriya">{selectedCourse.category}</Descriptions.Item>
            <Descriptions.Item label="Davomiylik">{selectedCourse.duration}</Descriptions.Item>
            <Descriptions.Item label="Narx">${selectedCourse.price}</Descriptions.Item>
            {selectedCourse.originalPrice && (
              <Descriptions.Item label="Asl Narx">
                <span className="line-through">${selectedCourse.originalPrice}</span>
              </Descriptions.Item>
            )}
            <Descriptions.Item label="Daraja">
              <Tag color={
                selectedCourse.level === 'beginner' ? 'green' : 
                selectedCourse.level === 'intermediate' ? 'blue' : 
                'red'
              }>
                {selectedCourse.level === 'beginner' ? 'Boshlang\'ich' : 
                 selectedCourse.level === 'intermediate' ? 'O\'rta' : 
                 'Murakkab'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="O'quvchilar Soni">{selectedCourse.studentsCount}</Descriptions.Item>
            <Descriptions.Item label="Reyting">
              {selectedCourse.rating ? (
                <div className="flex items-center">
                  <StarOutlined className="text-yellow-500 mr-1" />
                  <span>{selectedCourse.rating}</span>
                </div>
              ) : '-'}
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Space direction="vertical" size={4}>
                <Tag color={selectedCourse.status === 'active' ? 'green' : 'red'}>
                  {selectedCourse.status === 'active' ? 'Faol' : 'Nofaol'}
                </Tag>
                {selectedCourse.is_freeze && (
                  <Tag color="orange" icon={<PauseCircleOutlined />}>
                    Muzlatilgan
                  </Tag>
                )}
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="Tavsif" span={2}>
              {selectedCourse.description}
            </Descriptions.Item>
            {selectedCourse.requirements && selectedCourse.requirements.length > 0 && (
              <Descriptions.Item label="Talablar" span={2}>
                <ul className="list-disc pl-4">
                  {selectedCourse.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </Descriptions.Item>
            )}
            {selectedCourse.whatYouLearn && selectedCourse.whatYouLearn.length > 0 && (
              <Descriptions.Item label="O'rganasiz" span={2}>
                <ul className="list-disc pl-4">
                  {selectedCourse.whatYouLearn.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </Descriptions.Item>
            )}
            <Descriptions.Item label="Yaratilgan">
              {new Date(selectedCourse.createdAt).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
            <Descriptions.Item label="Yangilangan">
              {new Date(selectedCourse.updatedAt).toLocaleDateString('uz-UZ')}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default Courses;