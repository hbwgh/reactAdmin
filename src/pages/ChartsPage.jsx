import React from 'react';
import { Card, Row, Col } from 'antd';
import { Line, Column, Pie, Area, Bar } from '@ant-design/charts';

const ChartsPage = () => {
  // 折线图数据 - 月度访问趋势
  const lineData = [
    { month: '1 月', value: 12000 },
    { month: '2 月', value: 19000 },
    { month: '3 月', value: 15000 },
    { month: '4 月', value: 25000 },
    { month: '5 月', value: 22000 },
    { month: '6 月', value: 30000 },
    { month: '7 月', value: 35000 },
    { month: '8 月', value: 32000 },
    { month: '9 月', value: 40000 },
    { month: '10 月', value: 45000 },
    { month: '11 月', value: 42000 },
    { month: '12 月', value: 50000 },
  ];

  // 柱状图数据 - 周销售数据
  const columnData = [
    { day: '周一', value: 8500 },
    { day: '周二', value: 9200 },
    { day: '周三', value: 7800 },
    { day: '周四', value: 10500 },
    { day: '周五', value: 12000 },
    { day: '周六', value: 15000 },
    { day: '周日', value: 13500 },
  ];

  // 饼图数据 - 用户来源分布
  const pieData = [
    { type: '直接访问', value: 35 },
    { type: '搜索引擎', value: 28 },
    { type: '社交媒体', value: 20 },
    { type: '外部链接', value: 12 },
    { type: '邮件营销', value: 5 },
  ];

  // 面积图数据 - 季度收入对比
  const areaData = [
    { quarter: 'Q1', value: 180000, year: '2024' },
    { quarter: 'Q2', value: 220000, year: '2024' },
    { quarter: 'Q3', value: 250000, year: '2024' },
    { quarter: 'Q4', value: 320000, year: '2024' },
    { quarter: 'Q1', value: 220000, year: '2025' },
    { quarter: 'Q2', value: 280000, year: '2025' },
    { quarter: 'Q3', value: 310000, year: '2025' },
    { quarter: 'Q4', value: 400000, year: '2025' },
    { quarter: 'Q1', value: 280000, year: '2026' },
    { quarter: 'Q2', value: 350000, year: '2026' },
    { quarter: 'Q3', value: 420000, year: '2026' },
    { quarter: 'Q4', value: 480000, year: '2026' },
  ];

  // 条形图数据 - 产品性能评估
  const barData = [
    { target: '性能', value: 85 },
    { target: '稳定性', value: 90 },
    { target: '用户体验', value: 78 },
    { target: '功能完整性', value: 82 },
    { target: '安全性', value: 95 },
    { target: '可扩展性', value: 88 },
  ];

  // 环形图数据 - 设备类型占比
  const donutData = [
    { type: '桌面端', value: 55 },
    { type: '移动端', value: 35 },
    { type: '平板', value: 10 },
  ];

  // 折线图配置
  const lineConfig = {
    data: lineData,
    xField: 'month',
    yField: 'value',
    point: { shapeField: 'square', sizeField: 4 },
    lineStyle: { lineWidth: 2 },
    axisX: { labelAutoRotate: false, labelAutoHide: false },
    height: 300,
  };

  // 柱状图配置
  const columnConfig = {
    data: columnData,
    xField: 'day',
    yField: 'value',
    styleField: 'fill',
    colorField: 'day',
    height: 300,
  };

  // 饼图配置
  const pieConfig = {
    data: pieData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    innerRadius: 0,
    height: 300,
    label: {
      text: 'type',
      transform: [
        { type: 'binaryEncode', fields: ['value'] },
        { type: 'position' },
      ],
    },
    legend: { color: { position: 'right' } },
  };

  // 环形图配置
  const donutConfig = {
    data: donutData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    innerRadius: 0.6,
    height: 300,
    label: {
      text: 'type',
      transform: [
        { type: 'binaryEncode', fields: ['value'] },
        { type: 'position' },
      ],
    },
    legend: { color: { position: 'right' } },
  };

  // 面积图配置
  const areaConfig = {
    data: areaData,
    xField: 'quarter',
    yField: 'value',
    seriesField: 'year',
    shapeField: 'smooth',
    height: 350,
    axisX: { labelAutoRotate: false, labelAutoHide: false },
    legend: { color: { position: 'top' } },
  };

  // 条形图配置
  const barConfig = {
    data: barData,
    xField: 'target',
    yField: 'value',
    height: 300,
    axisX: { labelAutoRotate: false, labelAutoHide: false },
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1 className="page-title">📊 数据图表展示</h1>
        <p className="page-description">后台管理系统 - 实时数据监控面板</p>
      </div>

      {/* 图表区域 */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card title="📈 月度访问趋势" bordered={false}>
            <Line {...lineConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="📊 周销售数据" bordered={false}>
            <Column {...columnConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="🥧 用户来源分布" bordered={false}>
            <Pie {...pieConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="🍩 设备类型占比" bordered={false}>
            <Pie {...donutConfig} />
          </Card>
        </Col>
        <Col xs={24}>
          <Card title="📉 季度收入对比" bordered={false}>
            <Area {...areaConfig} />
          </Card>
        </Col>
        <Col xs={24}>
          <Card title="🎯 产品性能评估" bordered={false}>
            <Bar {...barConfig} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ChartsPage;
