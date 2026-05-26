import React, { useState } from 'react';
import { Form, InputNumber, Button, Typography, Card, Alert } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { useCheckout } from '../hooks/useCheckout';
import OrderSteps from '../components/OrderSteps';
import OrderSummary from '../components/OrderSummary';

const { Title, Text } = Typography;

const CheckoutPage: React.FC = () => {
    const navigate = useNavigate();
    const { items, totalAmount, clearCart } = useCart();
    const checkoutMutation = useCheckout();
    const [customerId, setCustomerId] = useState<number>(1);

    if (items.length === 0) {
        return (
            <div style={{ padding: '40px 48px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
                <OrderSteps current={1} />
                <Alert
                    message="Giỏ hàng trống"
                    description="Vui lòng thêm sách vào giỏ hàng trước khi thanh toán."
                    type="warning"
                    showIcon
                    style={{ marginBottom: 24 }}
                />
                <Button type="primary" onClick={() => navigate('/')} style={{ borderRadius: 8 }}>
                    Quay lại trang chủ
                </Button>
            </div>
        );
    }

    const handleCheckout = () => {
        checkoutMutation.mutate(
            {
                customerId,
                items: items.map((i) => ({ bookId: i.book.bookId, quantity: i.quantity })),
            },
            {
                onSuccess: () => {
                    clearCart();
                },
            }
        );
    };

    return (
        <div style={{ padding: '40px 48px', maxWidth: 900, margin: '0 auto' }}>
            <OrderSteps current={1} />

            <Title level={2} style={{ color: '#fff', marginBottom: 32 }}>
                Xác nhận đơn hàng
            </Title>

            {/* Customer ID Form */}
            <Card
                title="Thông tin khách hàng"
                style={{
                    borderRadius: 12,
                    marginBottom: 24,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <Form layout="inline">
                    <Form.Item label={<Text style={{ color: 'rgba(255,255,255,0.7)' }}>Mã khách hàng (Customer ID)</Text>}>
                        <InputNumber
                            min={1}
                            value={customerId}
                            onChange={(val) => setCustomerId(val || 1)}
                            size="large"
                            style={{ width: 200 }}
                        />
                    </Form.Item>
                </Form>
                <Text
                    type="secondary"
                    style={{ display: 'block', marginTop: 8, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}
                >
                    💡 Demo: Dùng Customer ID = 1 (có sẵn trong database)
                </Text>
            </Card>

            {/* Order Summary */}
            <Card
                style={{
                    borderRadius: 12,
                    marginBottom: 24,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <OrderSummary items={items} totalAmount={totalAmount} customerId={customerId} />
            </Card>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                <Button
                    size="large"
                    onClick={() => navigate('/cart')}
                    style={{ borderRadius: 8 }}
                >
                    ← Quay lại giỏ hàng
                </Button>
                <Button
                    type="primary"
                    size="large"
                    loading={checkoutMutation.isPending}
                    onClick={handleCheckout}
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
                    Đặt hàng & Thanh toán →
                </Button>
            </div>
        </div>
    );
};

export default CheckoutPage;
