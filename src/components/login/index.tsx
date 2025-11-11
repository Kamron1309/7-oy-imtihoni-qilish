// import React from "react";
// import { Button, Form, Input, Card } from "antd";
// import { UserOutlined, LockOutlined } from "@ant-design/icons";
// import type { LoginFormType } from "../../types";

// interface LoginProps {
//   onLogin: () => void;
// }

// const Login: React.FC<LoginProps> = ({ onLogin }) => {
//   const login = (values: LoginFormType) => {
//     console.log("Login values:", values);
//     onLogin();
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <Card className="w-[400px] shadow-lg">
//         <div className="text-center mb-6">
//           <h1 className="text-2xl font-bold text-gray-800">
//             Admin CRM ga Xush kelibsiz
//           </h1>
//           <p className="text-gray-600">Hisobingizga kiring</p>
//         </div>

//         <Form onFinish={login} layout="vertical">
//           <Form.Item
//             name="email"
//             rules={[{ required: true, message: "Iltimos email manzilingizni kiriting!" }]}
//           >
//             <Input prefix={<UserOutlined />} type="email" placeholder="Email manzilingiz" size="large" />
//           </Form.Item>

//           <Form.Item
//             name="password"
//             rules={[{ required: true, message: "Iltimos parolingizni kiriting!" }]}
//           >
//             <Input.Password prefix={<LockOutlined />} placeholder="Parol" size="large" />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" className="w-full" size="large">
//               Tizimga kirish
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// export default Login;



import React from "react";
import { Button, Form, Input, Card, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import Cookies from "js-cookie";
import type { LoginFormType } from "../../types";

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const login = (values: LoginFormType) => {
    console.log("Login values:", values);

    // Misol uchun: email va password tekshiruvi
    if (values.email === "admin@example.com" && values.password === "123456") {
      Cookies.set("token", "fake-jwt-token", { expires: 1 }); // 1 kunlik token
      message.success("Muvaffaqiyatli tizimga kirdingiz!");
      onLoginSuccess();
    } else {
      message.error("Email yoki parol noto‘g‘ri!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-[400px] shadow-lg">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Admin CRM ga Xush kelibsiz
          </h1>
          <p className="text-gray-600">Hisobingizga kiring</p>
        </div>

        <Form onFinish={login} layout="vertical">
          <Form.Item
            name="email"
            rules={[{ required: true, message: "Iltimos email manzilingizni kiriting!" }]}
          >
            <Input prefix={<UserOutlined />} type="email" placeholder="Email manzilingiz" size="large" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Iltimos parolingizni kiriting!" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Parol" size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full" size="large">
              Tizimga kirish
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
