import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Descriptions, Tag, Card, Table, Spin, Typography, Button, Space, Divider } from 'antd';
import { ArrowLeftOutlined, FileTextOutlined } from '@ant-design/icons';
import { useOrderDetail } from '../hooks/useOrder';
import { statusColor } from '../components/OrderSummary';
import InvoiceCard from '../components/InvoiceCard';

const { Title, Text } = Typography;

const OrderDetailPage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const { data: order, isLoading } = useOrderDetail(Number(orderId));

    if (isLoading) {
        return (
            <div style={{ textAlign: 'center', padding: 120 }}>
                <Spin size="large" tip="Đang tải đơn hàng..." />
            </div>
        );
    }

    if (!order) {
        return (
            <div style={{ textAlign: 'center', padding: 120 }}>
                <Text>Không tìm thấy đơn hàng</Text>
            </div>
        );
    }

    const itemColumns = [
        { title: 'Mã sách', dataIndex: 'bookId', key: 'bookId', width: 80 },
        { title: 'Tên sách', dataIndex: 'bookTitle', key: 'bookTitle' },
        {
            title: 'Đơn giá',
            dataIndex: 'unitPrice',
            key: 'unitPrice',
            render: (p: number) => `${p.toLocaleString('vi-VN')}₫`,
        },
        { title: 'Số lượng', dataIndex: 'quantity', key: 'quantity', width: 100 },
        {
            title: 'Thành tiền',
            dataIndex: 'lineTotal',
            key: 'lineTotal',
            render: (p: number) => (
                <Text strong style={{ color: '#e94560' }}>{p.toLocaleString('vi-VN')}₫</Text>
            ),
        },
    ];

    return (
        <div style={{ padding: '40px 48px', maxWidth: 1000, margin: '0 auto' }}>
            <Button
                type="text"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(-1)}
                style={{ marginBottom: 24, color: 'rgba(255,255,255,0.7)' }}
            >
                Quay lại
            </Button>

            <Title level={2} style={{ color: '#fff', marginBottom: 32 }}>
                <FileTextOutlined style={{ marginRight: 12, color: '#e94560' }} />
                Chi tiết đơn hàng #{order.orderId}
            </Title>

            {/* Order Info */}
            <Card
                style={{
                    borderRadius: 12,
                    marginBottom: 24,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <Descriptions column={{ xs: 1, sm: 2 }} labelStyle={{ fontWeight: 600 }}>
                    <Descriptions.Item label="Mã đơn hàng">
                        <Text strong>#{order.orderId}</Text>
                    </Descriptions.Item>
                    <Descriptions.Item label="Trạng thái">
                        <Tag color={statusColor[order.status] || 'default'} style={{ fontSize: 14, padding: '2px 12px' }}>
                            {order.status}
                        </Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="Khách hàng">{order.customerName}</Descriptions.Item>
                    <Descriptions.Item label="Ngày tạo">
                        {new Date(order.createdAt).toLocaleString('vi-VN')}
                    </Descriptions.Item>
                    <Descriptions.Item label="Tổng tiền">
                        <Text strong style={{ color: '#e94560', fontSize: 20 }}>
                            {order.totalAmount.toLocaleString('vi-VN')}₫
                        </Text>
                    </Descriptions.Item>
                </Descriptions>
            </Card>

            {/* Order Items */}
            <Card
                title="Danh sách sản phẩm"
                style={{
                    borderRadius: 12,
                    marginBottom: 24,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <Table
                    columns={itemColumns}
                    dataSource={order.items}
                    rowKey="bookId"
                    pagination={false}
                    summary={() => (
                        <Table.Summary.Row>
                            <Table.Summary.Cell index={0} colSpan={4}>
                                <strong>Tổng cộng</strong>
                            </Table.Summary.Cell>
                            <Table.Summary.Cell index={1}>
                                <Text strong style={{ color: '#e94560', fontSize: 16 }}>
                                    {order.totalAmount.toLocaleString('vi-VN')}₫
                                </Text>
                            </Table.Summary.Cell>
                        </Table.Summary.Row>
                    )}
                />
            </Card>

            {/* Payment Info */}
            {order.payment && (
                <Card
                    title="Thông tin thanh toán"
                    style={{
                        borderRadius: 12,
                        marginBottom: 24,
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                    }}
                >
                    <Descriptions column={{ xs: 1, sm: 2 }} labelStyle={{ fontWeight: 600 }}>
                        <Descriptions.Item label="Mã thanh toán">#{order.payment.paymentId}</Descriptions.Item>
                        <Descriptions.Item label="Phương thức">{order.payment.paymentMethod}</Descriptions.Item>
                        <Descriptions.Item label="Transaction Code">
                            <Text code>{order.payment.transactionCode}</Text>
                        </Descriptions.Item>
                        <Descriptions.Item label="Thời gian thanh toán">
                            {new Date(order.payment.paidAt).toLocaleString('vi-VN')}
                        </Descriptions.Item>
                        <Descriptions.Item label="Số tiền">
                            <Text strong style={{ color: '#52c41a' }}>
                                {order.payment.amount.toLocaleString('vi-VN')}₫
                            </Text>
                        </Descriptions.Item>
                    </Descriptions>
                </Card>
            )}

            {/* Invoice */}
            {order.invoice && (
                <InvoiceCard
                    invoiceId={order.invoice.invoiceId}
                    issuedDate={order.invoice.issuedDate}
                    pdfUrl={order.invoice.pdfUrl}
                    totalAmount={order.invoice.totalAmount}
                />
            )}

            <Divider />

            <Space>
                <Button
                    type="primary"
                    onClick={() => navigate('/')}
                    style={{
                        background: 'linear-gradient(135deg, #e94560, #c23152)',
                        border: 'none',
                        borderRadius: 8,
                    }}
                >
                    Quay lại trang chủ
                </Button>
            </Space>
        </div>
    );
};

export default OrderDetailPage;
