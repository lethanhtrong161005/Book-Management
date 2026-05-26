import React from 'react';
import { Drawer, List, InputNumber, Button, Typography, Empty, Space, Divider } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';

const { Text, Title } = Typography;

interface CartDrawerProps {
    open: boolean;
    onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ open, onClose }) => {
    const { items, removeItem, updateQuantity, totalAmount, totalItems } = useCart();
    const navigate = useNavigate();

    return (
        <Drawer
            title={
                <Space>
                    <ShoppingOutlined style={{ color: '#e94560' }} />
                    <span>Giỏ hàng ({totalItems})</span>
                </Space>
            }
            placement="right"
            onClose={onClose}
            open={open}
            width={420}
            footer={
                items.length > 0 ? (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                            <Title level={5} style={{ margin: 0 }}>Tổng cộng:</Title>
                            <Title level={4} style={{ margin: 0, color: '#e94560' }}>
                                {totalAmount.toLocaleString('vi-VN')}₫
                            </Title>
                        </div>
                        <Button
                            type="primary"
                            block
                            size="large"
                            onClick={() => {
                                onClose();
                                navigate('/cart');
                            }}
                            style={{
                                background: 'linear-gradient(135deg, #e94560, #c23152)',
                                border: 'none',
                                borderRadius: 8,
                                height: 48,
                                fontWeight: 600,
                                fontSize: 16,
                            }}
                        >
                            Xem giỏ hàng & Thanh toán
                        </Button>
                    </div>
                ) : null
            }
        >
            {items.length === 0 ? (
                <Empty description="Giỏ hàng trống" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ) : (
                <List
                    dataSource={items}
                    renderItem={(item) => (
                        <List.Item style={{ padding: '12px 0', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                                <Text strong style={{ fontSize: 14 }}>{item.book.title}</Text>
                                <br />
                                <Text type="secondary" style={{ fontSize: 13 }}>
                                    {item.book.price.toLocaleString('vi-VN')}₫
                                </Text>
                                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <InputNumber
                                        min={1}
                                        max={item.book.stockQuantity}
                                        value={item.quantity}
                                        onChange={(val) => val && updateQuantity(item.book.bookId, val)}
                                        size="small"
                                        style={{ width: 80 }}
                                    />
                                    <Text strong style={{ color: '#e94560' }}>
                                        {(item.book.price * item.quantity).toLocaleString('vi-VN')}₫
                                    </Text>
                                </div>
                            </div>
                            <Button
                                type="text"
                                danger
                                icon={<DeleteOutlined />}
                                onClick={() => removeItem(item.book.bookId)}
                                style={{ marginLeft: 8 }}
                            />
                        </List.Item>
                    )}
                />
            )}
            {items.length > 0 && <Divider />}
        </Drawer>
    );
};

export default CartDrawer;
