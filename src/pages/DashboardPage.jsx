import React from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import './DashboardPage.css';

const DashboardPage = () => {
  // 统计数据
  const statistics = [
    {
      title: '总用户数',
      value: 8846,
      prefix: <UserOutlined />,
      suffix: '人',
      trend: '+12.5%',
      color: '#1890ff',
    },
    {
      title: '在线用户',
      value: 126,
      prefix: <TeamOutlined />,
      suffix: '人',
      trend: '+3.2%',
      color: '#52c41a',
    },
    {
      title: '安全运行',
      value: 365,
      prefix: <SafetyCertificateOutlined />,
      suffix: '天',
      trend: '稳定',
      color: '#faad14',
    },
    {
      title: '访问量增长',
      value: 28.6,
      prefix: <RiseOutlined />,
      suffix: '%',
      trend: '+8.1%',
      color: '#722ed1',
    },
  ];

  // 访问趋势数据
  const visitData = [
    { day: '周一', visits: 234 },
    { day: '周二', visits: 312 },
    { day: '周三', visits: 289 },
    { day: '周四', visits: 356 },
    { day: '周五', visits: 423 },
    { day: '周六', visits: 198 },
    { day: '周日', visits: 167 },
  ];

  // 最新动态
  const latestData = [
    {
      key: '1',
      user: '张三',
      action: '登录系统',
      time: '2026-03-12 13:45:23',
      status: 'success',
    },
    {
      key: '2',
      user: '李四',
      action: '修改密码',
      time: '2026-03-12 13:32:11',
      status: 'success',
    },
    {
      key: '3',
      user: '王五',
      action: '登录失败',
      time: '2026-03-12 13:21:05',
      status: 'error',
    },
    {
      key: '4',
      user: '赵六',
      action: '添加用户',
      time: '2026-03-12 13:15:42',
      status: 'success',
    },
  ];

  const statusColors = {
    success: 'green',
    error: 'red',
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1 className="page-title">仪表盘</h1>
        <p className="page-description">欢迎使用 React Admin 后台管理系统</p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[24, 24]} className="statistics-row">
        {statistics.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="statistic-card" bordered={false}>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={<span style={{ color: stat.color }}>{stat.prefix}</span>}
                suffix={stat.suffix}
                valueStyle={{ color: stat.color }}
              />
              <div className="statistic-trend" style={{ color: stat.trend.startsWith('+') ? '#52c41a' : '#ff4d4f' }}>
                较昨日 {stat.trend}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 访问趋势和最新动态 */}
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={14}>
          <Card title="本周访问趋势" bordered={false}>
            <div className="visit-chart">
              {visitData.map((item, index) => (
                <div key={index} className="visit-bar">
                  <div className="visit-day">{item.day}</div>
                  <Progress
                    percent={(item.visits / 500) * 100}
                    showInfo={false}
                    strokeColor={{
                      '0%': '#108ee9',
                      '100%': '#87d068',
                    }}
                  />
                  <div className="visit-count">{item.visits}</div>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={10}>
          <Card title="最新动态" bordered={false}>
            <Table
              dataSource={latestData}
              pagination={false}
              size="small"
              columns={[
                {
                  title: '用户',
                  dataIndex: 'user',
                  key: 'user',
                },
                {
                  title: '操作',
                  dataIndex: 'action',
                  key: 'action',
                },
                {
                  title: '状态',
                  dataIndex: 'status',
                  key: 'status',
                  render: (status) => (
                    <Tag color={statusColors[status]}>
                      {status === 'success' ? '成功' : '失败'}
                    </Tag>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
