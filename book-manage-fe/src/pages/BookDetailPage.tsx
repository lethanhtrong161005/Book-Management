import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Descriptions, Button, Tag, Spin, Typography, Space, InputNumber, Row, Col } from 'antd';
import { ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useBookDetail } from '../hooks/useBooks';
import { useCart } from '../store/cartStore';
import { notification } from 'antd';

const { Title, Text } = Typography;

const BookDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const { data: book, isLoading } = useBookDetail(Number(id));
    const [quantity, setQuantity] = React.useState(1);

    if (isLoading) {
        return (
            <div style={{ textAlign: 'center', padding: 120 }}>
                <Spin size="large" tip="Đang tải thông tin sách..." />
            </div>
        );
    }

    if (!book) {
        return (
            <div style={{ textAlign: 'center', padding: 120 }}>
                <Text>Không tìm thấy sách</Text>
            </div>
        );
    }

    const isOutOfStock = book.stockQuantity <= 0;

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

            <Row gutter={48}>
                <Col xs={24} md={10}>
                    <div
                        style={{
                            height: 320,
                            background: 'linear-gradient(135deg, #e94560, #c23152, #0f3460)',
                            borderRadius: 20,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                top: -40,
                                right: -40,
                                width: 200,
                                height: 200,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.08)',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                bottom: -30,
                                left: -30,
                                width: 150,
                                height: 150,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.05)',
                            }}
                        />
                        <Text style={{ fontSize: 96 }}>📖</Text>
                    </div>
                </Col>

                <Col xs={24} md={14}>
                    <Title
                        level={2}
                        style={{
                            color: '#fff',
                            fontWeight: 700,
                            marginBottom: 16,
                            marginTop: 0,
                        }}
                    >
                        {book.title}
                    </Title>

                    <Descriptions
                        column={1}
                        style={{ marginBottom: 24 }}
                        labelStyle={{ color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}
                        contentStyle={{ color: 'rgba(255,255,255,0.85)' }}
                    >
                        <Descriptions.Item label="Mã sách">#{book.bookId}</Descriptions.Item>
                        <Descriptions.Item label="Giá">
                            <Text
                                style={{
                                    fontSize: 28,
                                    fontWeight: 800,
                                    background: 'linear-gradient(135deg, #e94560, #ff6b6b)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                {book.price.toLocaleString('vi-VN')}₫
                            </Text>
                        </Descriptions.Item>
                        <Descriptions.Item label="Tồn kho">
                            <Tag color={isOutOfStock ? 'red' : book.stockQuantity < 5 ? 'orange' : 'green'}>
                                {isOutOfStock ? 'Hết hàng' : `Còn ${book.stockQuantity} cuốn`}
                            </Tag>
                        </Descriptions.Item>
                        <Descriptions.Item label="Đã bán">
                            <Tag color="blue">{book.soldCount} cuốn</Tag>
                        </Descriptions.Item>
                    </Descriptions>

                    <Card
                        style={{
                            borderRadius: 12,
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.08)',
                        }}
                    >
                        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Số lượng:</Text>
                                <InputNumber
                                    min={1}
                                    max={book.stockQuantity}
                                    value={quantity}
                                    onChange={(val) => setQuantity(val || 1)}
                                    disabled={isOutOfStock}
                                    size="large"
                                    style={{ width: 120 }}
                                />
                            </div>
                            <Text style={{ color: 'rgba(255,255,255,0.5)' }}>
                                Tạm tính: <Text strong style={{ color: '#e94560', fontSize: 18 }}>
                                    {(book.price * quantity).toLocaleString('vi-VN')}₫
                                </Text>
                            </Text>
                            <Button
                                type="primary"
                                icon={<ShoppingCartOutlined />}
                                size="large"
                                block
                                disabled={isOutOfStock}
                                onClick={() => {
                                    addItem(book, quantity);
                                    notification.success({
                                        message: 'Đã thêm vào giỏ hàng',
                                        description: `${book.title} x${quantity}`,
                                        placement: 'topRight',
                                    });
                                }}
                                style={{
                                    background: isOutOfStock ? undefined : 'linear-gradient(135deg, #e94560, #c23152)',
                                    border: 'none',
                                    borderRadius: 10,
                                    height: 52,
                                    fontWeight: 600,
                                    fontSize: 16,
                                }}
                            >
                                {isOutOfStock ? 'Hết hàng' : 'Thêm vào giỏ hàng'}
                            </Button>
                        </Space>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default BookDetailPage;
