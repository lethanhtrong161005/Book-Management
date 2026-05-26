import React from 'react';
import { Table, InputNumber, Button, Typography, Empty, Space, Card } from 'antd';
import { DeleteOutlined, ShoppingOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useCart, type CartItem } from '../store/cartStore';
import OrderSteps from '../components/OrderSteps';

const { Title, Text } = Typography;

const CartPage: React.FC = () => {
    const navigate = useNavigate();
    const { items, removeItem, updateQuantity, clearCart, totalAmount, totalItems } = useCart();

    const columns = [
        {
            title: 'Sách',
            dataIndex: ['book', 'title'],
            key: 'title',
            render: (title: string, record: CartItem) => (
                <a
                    onClick={() => navigate(`/books/${record.book.bookId}`)}
                    style={{ color: '#e94560', fontWeight: 500, cursor: 'pointer' }}
                >
                    {title}
                </a>
            ),
        },
        {
            title: 'Đơn giá',
            dataIndex: ['book', 'price'],
            key: 'price',
            width: 150,
            render: (price: number) => (
                <Text strong>{price.toLocaleString('vi-VN')}₫</Text>
            ),
        },
        {
            title: 'Số lượng',
            key: 'quantity',
            width: 140,
            render: (_: unknown, record: CartItem) => (
                <InputNumber
                    min={1}
                    max={record.book.stockQuantity}
                    value={record.quantity}
                    onChange={(val) => val && updateQuantity(record.book.bookId, val)}
                    size="small"
                    style={{ width: 90 }}
                />
            ),
        },
        {
            title: 'Thành tiền',
            key: 'lineTotal',
            width: 160,
            render: (_: unknown, record: CartItem) => (
                <Text strong style={{ color: '#e94560' }}>
                    {(record.book.price * record.quantity).toLocaleString('vi-VN')}₫
                </Text>
            ),
        },
        {
            title: '',
            key: 'action',
            width: 60,
            render: (_: unknown, record: CartItem) => (
                <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => removeItem(record.book.bookId)}
                />
            ),
        },
    ];

    return (
        <div style={{ padding: '40px 48px', maxWidth: 1100, margin: '0 auto' }}>
            <OrderSteps current={0} />

            <Title level={2} style={{ color: '#fff', marginBottom: 32 }}>
                <ShoppingOutlined style={{ marginRight: 12, color: '#e94560' }} />
                Giỏ hàng ({totalItems} sản phẩm)
            </Title>

            {items.length === 0 ? (
                <Empty
                    description="Giỏ hàng trống"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    style={{ padding: 60 }}
                >
                    <Button type="primary" onClick={() => navigate('/')} style={{ borderRadius: 8 }}>
                        Tiếp tục mua sắm
                    </Button>
                </Empty>
            ) : (
                <>
                    <Table
                        columns={columns}
                        dataSource={items}
                        rowKey={(record) => record.book.bookId}
                        pagination={false}
                        style={{ marginBottom: 24 }}
                        summary={() => (
                            <Table.Summary.Row>
                                <Table.Summary.Cell index={0} colSpan={3}>
                                    <Title level={4} style={{ margin: 0 }}>Tổng cộng</Title>
                                </Table.Summary.Cell>
                                <Table.Summary.Cell index={1} colSpan={2}>
                                    <Title level={3} style={{ margin: 0, color: '#e94560' }}>
                                        {totalAmount.toLocaleString('vi-VN')}₫
                                    </Title>
                                </Table.Summary.Cell>
                            </Table.Summary.Row>
                        )}
                    />

                    <Card
                        style={{
                            borderRadius: 12,
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: 16,
                            }}
                        >
                            <Space>
                                <Button
                                    icon={<ArrowLeftOutlined />}
                                    onClick={() => navigate('/')}
                                    size="large"
                                    style={{ borderRadius: 8 }}
                                >
                                    Tiếp tục mua
                                </Button>
                                <Button
                                    danger
                                    onClick={clearCart}
                                    size="large"
                                    style={{ borderRadius: 8 }}
                                >
                                    Xóa giỏ hàng
                                </Button>
                            </Space>
                            <Button
                                type="primary"
                                size="large"
                                onClick={() => navigate('/checkout')}
                                style={{
                                    background: 'linear-gradient(135deg, #e94560, #c23152)',
                                    border: 'none',
                                    borderRadius: 10,
                                    height: 52,
                                    paddingInline: 48,
                                    fontWeight: 600,
                                    fontSize: 16,
                                }}
                            >
                                Tiến hành thanh toán →
                            </Button>
                        </div>
                    </Card>
                </>
            )}
        </div>
    );
};

export default CartPage;
