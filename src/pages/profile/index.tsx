import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  Upload, 
  message, 
  Avatar,
  Descriptions,
  Tag,
  Divider,
  Row,
  Col,
  Modal,
  Space,
  Switch,
  List,
  Timeline,
  Statistic
} from 'antd';
import { 
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  LockOutlined,
  CameraOutlined,
  EditOutlined,
  SaveOutlined,
  SafetyCertificateOutlined,
  HistoryOutlined,
  SettingOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { useAxios } from '../../hooks/useAxios';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

const { TextArea } = Input;

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  bio?: string;
  department?: string;
  position?: string;
}

interface LoginHistory {
  id: string;
  ipAddress: string;
  device: string;
  location: string;
  loginTime: string;
  status: 'success' | 'failed';
}

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loginHistory, setLoginHistory] = useState<LoginHistory[]>([]);
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const axios = useAxios();
  const navigate = useNavigate();

  // Profil ma'lumotlarini olish
  const fetchProfile = async () => {
    setLoading(true);
    try {
      // Profil ma'lumotlarini olish (hozircha demo ma'lumotlar)
      const userData: UserProfile = {
        id: '1',
        name: 'Admin User',
        email: 'admin@crm.com',
        phone: '+998901234567',
        avatar: 'https://via.placeholder.com/150',
        role: 'Super Admin',
        status: 'active',
        lastLogin: new Date().toISOString(),
        createdAt: '2024-01-01',
        updatedAt: new Date().toISOString(),
        bio: 'CRM tizimi administratori. Dasturlash va tizimlar boshqaruvi bo\'yicha mutaxassis.',
        department: 'IT Department',
        position: 'System Administrator'
      };
      setProfile(userData);
      profileForm.setFieldsValue(userData);

      // Login tarixini olish
      const historyData: LoginHistory[] = [
        {
          id: '1',
          ipAddress: '192.168.1.100',
          device: 'Chrome on Windows',
          location: 'Tashkent, Uzbekistan',
          loginTime: new Date().toISOString(),
          status: 'success'
        },
        {
          id: '2',
          ipAddress: '192.168.1.50',
          device: 'Safari on iPhone',
          location: 'Tashkent, Uzbekistan',
          loginTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          status: 'success'
        },
        {
          id: '3',
          ipAddress: '192.168.1.75',
          device: 'Firefox on MacOS',
          location: 'Tashkent, Uzbekistan',
          loginTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'failed'
        }
      ];
      setLoginHistory(historyData);
    } catch (error: any) {
      console.error('Error fetching profile:', error);
      message.error('Profil ma\'lumotlarini yuklashda xatolik!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Profilni yangilash
  const updateProfile = async (values: any) => {
    setLoading(true);
    try {
      const response = await axios({ 
        url: 'api/auth/edit-profile', 
        method: 'PUT',
        body: values
      });
      message.success('Profil muvaffaqiyatli yangilandi!');
      setEditMode(false);
      fetchProfile(); // Yangilangan ma'lumotlarni qayta yuklash
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Profilni yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Profil rasmini yangilash
  const updateProfileImage = async (file: File) => {
    setAvatarLoading(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const response = await axios({ 
        url: 'api/auth/edit-profile-img', 
        method: 'PUT',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
      message.success('Profil rasmi muvaffaqiyatli yangilandi!');
      fetchProfile(); // Yangilangan ma'lumotlarni qayta yuklash
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Profil rasmini yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    } finally {
      setAvatarLoading(false);
    }
  };

  // Parolni yangilash
  const updatePassword = async (values: PasswordForm) => {
    setPasswordLoading(true);
    try {
      const response = await axios({ 
        url: 'api/auth/edit-password', 
        method: 'PUT',
        body: {
          currentPassword: values.currentPassword,
          newPassword: values.newPassword
        }
      });
      message.success('Parol muvaffaqiyatli yangilandi!');
      setPasswordModalVisible(false);
      passwordForm.resetFields();
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Parolni yangilashda xatolik!';
      message.error(errorMessage);
      throw error;
    } finally {
      setPasswordLoading(false);
    }
  };

  // Avatar yuklash
  const handleAvatarUpload = (info: any) => {
    if (info.file.status === 'done') {
      updateProfileImage(info.file.originFileObj);
    }
  };

  // Profil formasi
  const onProfileFinish = async (values: any) => {
    try {
      await updateProfile(values);
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Parol formasi
  const onPasswordFinish = async (values: PasswordForm) => {
    try {
      if (values.newPassword !== values.confirmPassword) {
        message.error('Yangi parol va tasdiqlash paroli mos kelmadi!');
        return;
      }
      await updatePassword(values);
    } catch (error) {
      // Xatolik message allaqachon ko'rsatilgan
    }
  };

  // Chiqish
  const handleLogout = () => {
    Modal.confirm({
      title: 'Chiqishni tasdiqlang',
      content: 'Haqiqatan ham hisobingizdan chiqmoqchimisiz?',
      okText: 'Ha, chiqish',
      cancelText: 'Bekor qilish',
      onOk: () => {
        Cookies.remove('token');
        navigate('/login');
        message.success('Muvaffaqiyatli chiqildi!');
      },
    });
  };

  // Upload konfiguratsiyasi
  const uploadProps = {
    name: 'avatar',
    multiple: false,
    showUploadList: false,
    beforeUpload: (file: File) => {
      const isImage = file.type.startsWith('image/');
      if (!isImage) {
        message.error('Faqat rasm fayllarini yuklash mumkin!');
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error('Rasm hajmi 2MB dan kichik bo\'lishi kerak!');
        return false;
      }
      return true;
    },
    customRequest: ({ file, onSuccess }: any) => {
      setTimeout(() => {
        onSuccess('ok');
      }, 0);
    },
    onChange: handleAvatarUpload,
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <UserOutlined className="mr-2 text-blue-500" />
          Profil Boshqaruvi
        </h1>
        <p className="text-gray-600">Shaxsiy ma'lumotlaringiz va hisob sozlamalari</p>
      </div>

      <Row gutter={[16, 16]}>
        {/* Profil ma'lumotlari */}
        <Col xs={24} lg={8}>
          <Card 
            loading={loading}
            className="shadow-sm border-0"
          >
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <Avatar
                  size={100}
                  src={profile?.avatar}
                  icon={<UserOutlined />}
                  className="border-4 border-white shadow-lg"
                />
                <Upload {...uploadProps}>
                  <Button
                    type="primary"
                    shape="circle"
                    icon={<CameraOutlined />}
                    size="small"
                    className="absolute bottom-0 right-0 shadow-md"
                    loading={avatarLoading}
                  />
                </Upload>
              </div>
              <h2 className="text-xl font-semibold mt-4">{profile?.name}</h2>
              <p className="text-gray-600">{profile?.position}</p>
              <Tag color="blue" className="mt-2">
                {profile?.role}
              </Tag>
            </div>

            <Descriptions column={1} size="small">
              <Descriptions.Item label="Email">
                {profile?.email}
              </Descriptions.Item>
              <Descriptions.Item label="Telefon">
                {profile?.phone || 'Mavjud emas'}
              </Descriptions.Item>
              <Descriptions.Item label="Bo'lim">
                {profile?.department || 'Mavjud emas'}
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={profile?.status === 'active' ? 'green' : 'red'}>
                  {profile?.status === 'active' ? 'Faol' : 'Nofaol'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Oxirgi kirish">
                {profile?.lastLogin ? new Date(profile.lastLogin).toLocaleString('uz-UZ') : 'Mavjud emas'}
              </Descriptions.Item>
              <Descriptions.Item label="Hisob ochilgan">
                {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('uz-UZ') : 'Mavjud emas'}
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            <Space direction="vertical" style={{ width: '100%' }}>
              <Button 
                type="primary" 
                icon={<EditOutlined />}
                onClick={() => setEditMode(true)}
                block
              >
                Profilni Tahrirlash
              </Button>
              <Button 
                icon={<SafetyCertificateOutlined />}
                onClick={() => setPasswordModalVisible(true)}
                block
              >
                Parolni Yangilash
              </Button>
              <Button 
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                danger
                block
              >
                Chiqish
              </Button>
            </Space>
          </Card>

          {/* Statistika */}
          <Card className="shadow-sm border-0 mt-4">
            <div className="text-center mb-4">
              <SettingOutlined className="text-2xl text-blue-500" />
              <h3 className="font-semibold mt-2">Faollik</h3>
            </div>
            <Row gutter={[8, 8]}>
              <Col span={12}>
                <Statistic
                  title="Kirishlar"
                  value={loginHistory.length}
                  prefix={<HistoryOutlined />}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Muvaffaqiyatli"
                  value={loginHistory.filter(h => h.status === 'success').length}
                  suffix={`/ ${loginHistory.length}`}
                />
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Profil tahrirlash va boshqa ma'lumotlar */}
        <Col xs={24} lg={16}>
          {/* Profil tahrirlash formasi */}
          <Card 
            title={
              <div className="flex items-center">
                <EditOutlined className="mr-2 text-blue-500" />
                {editMode ? 'Profilni Tahrirlash' : 'Shaxsiy Ma\'lumotlar'}
              </div>
            }
            className="shadow-sm border-0 mb-4"
            extra={
              editMode ? (
                <Space>
                  <Button onClick={() => setEditMode(false)}>
                    Bekor qilish
                  </Button>
                  <Button 
                    type="primary" 
                    icon={<SaveOutlined />}
                    onClick={() => profileForm.submit()}
                    loading={loading}
                  >
                    Saqlash
                  </Button>
                </Space>
              ) : null
            }
          >
            <Form
              form={profileForm}
              layout="vertical"
              onFinish={onProfileFinish}
              disabled={!editMode}
            >
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="name"
                    label="To'liq Ism"
                    rules={[{ required: true, message: 'Iltimos ism kiriting!' }]}
                  >
                    <Input 
                      prefix={<UserOutlined />}
                      placeholder="To'liq ismingiz"
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="email"
                    label="Email Manzil"
                    rules={[
                      { required: true, message: 'Iltimos email kiriting!' },
                      { type: 'email', message: 'Iltimos to\'g\'ri email formatida kiriting!' }
                    ]}
                  >
                    <Input 
                      prefix={<MailOutlined />}
                      placeholder="email@example.com"
                      size="large"
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="phone"
                    label="Telefon Raqami"
                  >
                    <Input 
                      prefix={<PhoneOutlined />}
                      placeholder="+998901234567"
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="position"
                    label="Lavozim"
                  >
                    <Input 
                      placeholder="Lavozimingiz"
                      size="large"
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="department"
                label="Bo'lim"
              >
                <Input 
                  placeholder="Ishlayotgan bo'limingiz"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="bio"
                label="Bio"
              >
                <TextArea 
                  placeholder="O'zingiz haqingizda qisqacha ma'lumot..."
                  rows={4}
                />
              </Form.Item>
            </Form>

            {!editMode && profile?.bio && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800">Bio</h4>
                <p className="text-blue-700 mt-2">{profile.bio}</p>
              </div>
            )}
          </Card>

          {/* Login tarixi */}
          <Card 
            title={
              <div className="flex items-center">
                <HistoryOutlined className="mr-2 text-green-500" />
                Oxirgi Kirish Tarixi
              </div>
            }
            className="shadow-sm border-0"
          >
            <Timeline>
              {loginHistory.map((history) => (
                <Timeline.Item
                  key={history.id}
                  color={history.status === 'success' ? 'green' : 'red'}
                  dot={history.status === 'success' ? <UserOutlined /> : <LockOutlined />}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{history.device}</p>
                      <p className="text-sm text-gray-600">{history.ipAddress} • {history.location}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(history.loginTime).toLocaleString('uz-UZ')}
                      </p>
                    </div>
                    <Tag color={history.status === 'success' ? 'green' : 'red'}>
                      {history.status === 'success' ? 'Muvaffaqiyatli' : 'Xatolik'}
                    </Tag>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Col>
      </Row>

      {/* Parol yangilash modali */}
      <Modal
        title={
          <div className="flex items-center">
            <SafetyCertificateOutlined className="mr-2 text-blue-500" />
            Parolni Yangilash
          </div>
        }
        open={passwordModalVisible}
        onCancel={() => {
          setPasswordModalVisible(false);
          passwordForm.resetFields();
        }}
        footer={null}
        width={500}
      >
        <Form
          form={passwordForm}
          layout="vertical"
          onFinish={onPasswordFinish}
        >
          <Form.Item
            name="currentPassword"
            label="Joriy Parol"
            rules={[{ required: true, message: 'Iltimos joriy parolni kiriting!' }]}
          >
            <Input.Password 
              prefix={<LockOutlined />}
              placeholder="Joriy parolingiz"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="Yangi Parol"
            rules={[
              { required: true, message: 'Iltimos yangi parol kiriting!' },
              { min: 6, message: 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak!' }
            ]}
          >
            <Input.Password 
              prefix={<LockOutlined />}
              placeholder="Yangi parol"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Yangi Parolni Tasdiqlash"
            rules={[
              { required: true, message: 'Iltimos yangi parolni tasdiqlang!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Parollar mos kelmadi!'));
                },
              }),
            ]}
          >
            <Input.Password 
              prefix={<LockOutlined />}
              placeholder="Yangi parolni qayta kiriting"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button 
                onClick={() => {
                  setPasswordModalVisible(false);
                  passwordForm.resetFields();
                }}
              >
                Bekor qilish
              </Button>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={passwordLoading}
              >
                Parolni Yangilash
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Profile;