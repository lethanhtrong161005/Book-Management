import React, { useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Card, Button, Typography, Descriptions, Input, Space, Divider } from 'antd';
import { CreditCardOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { usePaymentCallback } from '../hooks/usePaymentCallback';
import OrderSteps from '../components/OrderSteps';

const { Title, Text, Paragraph } = Typography;

const PaymentPage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const location = useLocation();
    const checkoutData = (location.state as any)?.checkoutData;
    const orderIdNum = Number(orderId);

    const paymentCallbackMutation = usePaymentCallback(orderIdNum);
    const [transactionCode] = useState(
        `MOCK_TXN_${Date.now()}`
    );
    const [paymentMethod, setPaymentMethod] = useState('VNPAY');

    const handleSimulatePayment = () => {
        paymentCallbackMutation.mutate({
            transactionCode,
            paymentMethod,
        });
    };

    return (
        <div style={{ padding: '40px 48px', maxWidth: 800, margin: '0 auto' }}>
            <OrderSteps current={2} />

            <Title level={2} style={{ color: '#fff', marginBottom: 32, textAlign: 'center' }}>
                <CreditCardOutlined style={{ marginRight: 12, color: '#e94560' }} />
                Thanh toán đơn hàng
            </Title>

            {/* Order Info */}
            {checkoutData && (
                <Card
                    style={{
                        borderRadius: 12,
                        marginBottom: 24,
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                    }}
                >
                    <Descriptions column={1} labelStyle={{ fontWeight: 600 }}>
                        <Descriptions.Item label="Mã đơn hàng">
                            <Text strong style={{ color: '#e94560', fontSize: 18 }}>#{checkoutData.orderId}</Text>
                        </Descriptions.Item>
                        <Descriptions.Item label="Trạng thái">
                            <Text style={{ color: '#faad14' }}>{checkoutData.status}</Text>
                        </Descriptions.Item>
                        <Descriptions.Item label="Tổng tiền">
                            <Text strong style={{ color: '#e94560', fontSize: 20 }}>
                                {checkoutData.totalAmount?.toLocaleString('vi-VN')}₫
                            </Text>
                        </Descriptions.Item>
                        <Descriptions.Item label="Payment URL">
                            <a href={checkoutData.paymentUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#e94560' }}>
                                {checkoutData.paymentUrl}
                            </a>
                        </Descriptions.Item>
                    </Descriptions>
                </Card>
            )}

            {/* Payment Simulation */}
            <Card
                title={
                    <Space>
                        <ThunderboltOutlined style={{ color: '#faad14' }} />
                        <span>Mô phỏng thanh toán (Mock Payment)</span>
                    </Space>
                }
                style={{
                    borderRadius: 12,
                    background: 'linear-gradient(145deg, rgba(250,173,20,0.05), rgba(233,69,96,0.05))',
                    border: '1px solid rgba(250,173,20,0.2)',
                }}
            >
                <Paragraph style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
                    Trong demo, bạn có thể mô phỏng thanh toán thành công bằng cách nhấn nút bên dưới.
                    Hệ thống sẽ gọi Payment Callback API để xử lý.
                </Paragraph>

                <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    <div>
                        <Text style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 4 }}>
                            Transaction Code:
                        </Text>
                        <Input value={transactionCode} disabled style={{ fontFamily: 'monospace' }} />
                    </div>
                    <div>
                        <Text style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 4 }}>
                            Phương thức thanh toán:
                        </Text>
                        <Space>
                            {['VNPAY', 'MOMO', 'ZALOPAY'].map((method) => (
                                <Button
                                    key={method}
                                    type={paymentMethod === method ? 'primary' : 'default'}
                                    onClick={() => setPaymentMethod(method)}
                                    style={{
                                        borderRadius: 8,
                                        ...(paymentMethod === method
                                            ? { background: '#e94560', borderColor: '#e94560' }
                                            : {}),
                                    }}
                                >
                                    {method}
                                </Button>
                            ))}
                        </Space>
                    </div>

                    <Divider />

                    <Button
                        type="primary"
                        size="large"
                        block
                        loading={paymentCallbackMutation.isPending}
                        onClick={handleSimulatePayment}
                        icon={<CreditCardOutlined />}
                        style={{
                            background: 'linear-gradient(135deg, #52c41a, #389e0d)',
                            border: 'none',
                            borderRadius: 10,
                            height: 52,
                            fontWeight: 600,
                            fontSize: 16,
                        }}
                    >
                        ✅ Xác nhận thanh toán thành công
                    </Button>
                </Space>
            </Card>
        </div>
    );
};

export default PaymentPage;
