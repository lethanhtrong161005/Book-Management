import React from 'react';
import { Card, Typography, Button, Tag, Space } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { Book } from '../types/book';
import { useCart } from '../store/cartStore';

const { Text, Title } = Typography;

interface BookCardProps {
    book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const navigate = useNavigate();
    const { addItem } = useCart();

    const isOutOfStock = book.stockQuantity <= 0;

    return (
        <Card
            hoverable
            style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.06)',
                background: 'linear-gradient(145deg, #1e1e2e, #252540)',
                transition: 'all 0.3s ease',
            }}
            styles={{
                body: { padding: '24px' },
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(233,69,96,0.15)';
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
        >
            <div
                style={{
                    height: 140,
                    background: 'linear-gradient(135deg, #e94560 0%, #c23152 100%)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: -20,
                        right: -20,
                        width: 100,
                        height: 100,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                    }}
                />
                <Text style={{ fontSize: 48, filter: 'grayscale(0)' }}>📚</Text>
            </div>

            <Title
                level={5}
                style={{
                    color: '#fff',
                    margin: '0 0 8px 0',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                }}
            >
                {book.title}
            </Title>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #e94560, #ff6b6b)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    {book.price.toLocaleString('vi-VN')}₫
                </Text>
                <Tag color={isOutOfStock ? 'red' : book.stockQuantity < 5 ? 'orange' : 'green'}>
                    {isOutOfStock ? 'Hết hàng' : `Còn ${book.stockQuantity}`}
                </Tag>
            </div>

            <Text type="secondary" style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
                Đã bán: {book.soldCount}
            </Text>

            <Space style={{ marginTop: 16, width: '100%' }} direction="vertical">
                <Button
                    type="primary"
                    icon={<ShoppingCartOutlined />}
                    block
                    disabled={isOutOfStock}
                    onClick={(e) => {
                        e.stopPropagation();
                        addItem(book, 1);
                    }}
                    style={{
                        background: isOutOfStock ? undefined : 'linear-gradient(135deg, #e94560, #c23152)',
                        border: 'none',
                        borderRadius: 8,
                        height: 40,
                        fontWeight: 600,
                    }}
                >
                    Thêm vào giỏ
                </Button>
                <Button
                    type="default"
                    icon={<EyeOutlined />}
                    block
                    onClick={() => navigate(`/books/${book.bookId}`)}
                    style={{
                        borderRadius: 8,
                        height: 40,
                        fontWeight: 500,
                        borderColor: 'rgba(255,255,255,0.15)',
                        color: 'rgba(255,255,255,0.85)',
                        background: 'rgba(255,255,255,0.04)',
                    }}
                >
                    Chi tiết
                </Button>
            </Space>
        </Card>
    );
};

export default BookCard;
