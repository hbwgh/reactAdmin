import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Popconfirm, Card, Typography, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;

const UserManagement = () => {
  const [users, setUsers] = useState([
    { key: '1', name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '活跃' },
    { key: '2', name: '李四', email: 'lisi@example.com', role: '用户', status: '活跃' },
    { key: '3', name: '王五', email: 'wangwu@example.com', role: '用户', status: '禁用' },
    { key: '4', name: '赵六', email: 'zhaoliu@example.com', role: '编辑', status: '活跃' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();

  // 表格列定义
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      filters: [
        { text: '管理员', value: '管理员' },
        { text: '用户', value: '用户' },
        { text: '编辑', value: '编辑' },
      ],
      onFilter: (value, record) => record.role === value,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <span style={{ color: status === '活跃' ? '#52c41a' : '#ff4d4f' }}>
          {status === '活跃' ? '● 活跃' : '● 禁用'}
        </span>
      ),
      filters: [
        { text: '活跃', value: '活跃' },
        { text: '禁用', value: '禁用' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个用户吗？"
            onConfirm={() => handleDelete(record.key)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // 打开新增模态框
  const handleAdd = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // 打开编辑模态框
  const handleEdit = (record) => {
    setEditingUser(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  // 删除用户
  const handleDelete = (key) => {
    setUsers(users.filter(user => user.key !== key));
    message.success('用户已删除');
  };

  // 提交表单
  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingUser) {
        // 编辑
        setUsers(users.map(user => 
          user.key === editingUser.key ? { ...user, ...values } : user
        ));
        message.success('用户信息已更新');
      } else {
        // 新增
        const newUser = {
          key: Date.now().toString(),
          ...values,
        };
        setUsers([...users, newUser]);
        message.success('用户已添加');
      }
      setIsModalOpen(false);
      form.resetFields();
    });
  };

  // 搜索过滤
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="user-management-page">
      <div className="page-header">
        <h1 className="page-title">用户管理</h1>
        <p className="page-description">管理系统用户信息，包括添加、编辑和删除用户</p>
      </div>
      
      <Card className="user-table-card">
      <Row gutter={[16, 16]} className="user-table-header">
        <Col flex="auto">
          <Title level={2}>用户管理</Title>
        </Col>
        <Col>
          <Space>
            <Input
              placeholder="搜索姓名或邮箱..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 250 }}
            />
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              新增用户
            </Button>
          </Space>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={filteredUsers}
        pagination={{ pageSize: 10, showSizeChanger: true }}
        rowKey="key"
      />

      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={isModalOpen}
        onOk={handleSubmit}
        onCancel={() => setIsModalOpen(false)}
        okText="确定"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select placeholder="请选择角色">
              <Option value="管理员">管理员</Option>
              <Option value="编辑">编辑</Option>
              <Option value="用户">用户</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="活跃">活跃</Option>
              <Option value="禁用">禁用</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
    </div>
  );
};

export default UserManagement;
