import React from 'react';
import { Form, Input, Button, Checkbox, Card, message, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const { Title } = Typography;

const LoginPage = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    console.log('登录信息:', values);
    // 保存登录状态
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('username', values.username);
    message.success('登录成功！');
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-circle circle-1"></div>
        <div className="login-circle circle-2"></div>
        <div className="login-circle circle-3"></div>
      </div>
      
      <Card className="login-card">
        <div className="login-header">
          <div className="login-logo">🌽</div>
          <Title level={2} className="login-title">React Admin</Title>
          <p className="login-subtitle">欢迎登录后台管理系统</p>
        </div>

        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="用户名：admin"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码：123456"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <div className="login-options">
              <Checkbox>记住我</Checkbox>
              <a href="/forgot-password" className="forgot-password">忘记密码？</a>
            </div>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              登录
            </Button>
          </Form.Item>

          <div className="login-tips">
            <p>测试账号：admin / 123456</p>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
