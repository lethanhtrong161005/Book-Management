import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Result, Button, Spin, Space, Card } from 'antd';
import { SmileOutlined } from '@ant-design/icons';
import { useOrderDetail, useInvoice } from '../hooks/useOrder';
import OrderSteps from '../components/OrderSteps';
import InvoiceCard from '../components/InvoiceCard';

const OrderSuccessPage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const orderIdNum = Number(orderId);
    const { data: order, isLoading: orderLoading } = useOrderDetail(orderIdNum);
    const { data: invoice, isLoading: invoiceLoading } = useInvoice(orderIdNum);

    if (orderLoading || invoiceLoading) {
        return (
            <div style={{ textAlign: 'center', padding: 120 }}>
                <Spin size="large" tip="Đang tải thông tin..." />
            </div>
        );
    }

    return (
        <div style={{ padding: '40px 48px', maxWidth: 800, margin: '0 auto' }}>
            <OrderSteps current={4} />

            <Result
                icon={<SmileOutlined style={{ color: '#52c41a' }} />}
                status="success"
                title={
                    <span style={{ color: '#fff', fontSize: 28, fontWeight: 700 }}>
                        🎉 Đặt hàng thành công!
                    </span>
                }
                subTitle={
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16 }}>
                        Đơn hàng #{orderId} đã được xử lý thành công. Hóa đơn đã được xuất.
                    </span>
                }
                extra={
                    <Space size="large" wrap>
                        <Button
                            type="primary"
                            size="large"
                            onClick={() => navigate(`/orders/${orderId}`)}
                            style={{
                                background: 'linear-gradient(135deg, #e94560, #c23152)',
                                border: 'none',
                                borderRadius: 10,
                                height: 48,
                                paddingInline: 32,
                                fontWeight: 600,
                            }}
                        >
                            Xem chi tiết đơn hàng
                        </Button>
                        <Button
                            size="large"
                            onClick={() => navigate('/')}
                            style={{ borderRadius: 10, height: 48, paddingInline: 32 }}
                        >
                            Tiếp tục mua sắm
                        </Button>
                    </Space>
                }
                style={{
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 16,
                    border: '1px solid rgba(82,196,26,0.2)',
                    padding: '48px 24px',
                    marginBottom: 32,
                }}
            />

            {/* Invoice */}
            {invoice && (
                <InvoiceCard
                    invoiceId={invoice.invoiceId}
                    issuedDate={invoice.issuedDate}
                    pdfUrl={invoice.pdfUrl}
                    totalAmount={invoice.totalAmount}
                />
            )}

            {/* Order Summary */}
            {order && (
                <Card
                    title="Tóm tắt đơn hàng"
                    style={{
                        marginTop: 24,
                        borderRadius: 12,
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                    }}
                >
                    <p><strong>Khách hàng:</strong> {order.customerName}</p>
                    <p><strong>Trạng thái:</strong> {order.status}</p>
                    <p>
                        <strong>Tổng tiền:</strong>{' '}
                        <span style={{ color: '#e94560', fontWeight: 700, fontSize: 18 }}>
                            {order.totalAmount.toLocaleString('vi-VN')}₫
                        </span>
                    </p>
                    <p><strong>Số sản phẩm:</strong> {order.items?.length || 0} loại</p>
                </Card>
            )}
        </div>
    );
};

export default OrderSuccessPage;
