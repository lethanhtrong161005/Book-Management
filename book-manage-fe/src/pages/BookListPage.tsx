import React, { useState } from 'react';
import { Typography, Input, Row, Col, Segmented, Spin, Empty } from 'antd';
import { AppstoreOutlined, UnorderedListOutlined, SearchOutlined } from '@ant-design/icons';
import { useBooks } from '../hooks/useBooks';
import BookCard from '../components/BookCard';
import BookTable from '../components/BookTable';

const { Title, Text } = Typography;

const BookListPage: React.FC = () => {
    const [keyword, setKeyword] = useState('');
    const [viewMode, setViewMode] = useState<string>('grid');
    const { data: books, isLoading } = useBooks(keyword || undefined);

    return (
        <div style={{ padding: '40px 48px' }}>
            {/* Hero Section */}
            <div
                style={{
                    textAlign: 'center',
                    marginBottom: 48,
                    padding: '48px 24px',
                    background: 'linear-gradient(135deg, rgba(233,69,96,0.1), rgba(15,52,96,0.2))',
                    borderRadius: 20,
                    border: '1px solid rgba(233,69,96,0.15)',
                }}
            >
                <Title
                    level={1}
                    style={{
                        margin: '0 0 8px 0',
                        fontSize: 36,
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #e94560, #ff6b6b, #ffa07a)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    📚 Kho Sách Online
                </Title>
                <Text style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }}>
                    Tìm kiếm và đặt mua sách yêu thích của bạn
                </Text>
            </div>

            {/* Search & View Toggle */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 32,
                    flexWrap: 'wrap',
                    gap: 16,
                }}
            >
                <Input.Search
                    placeholder="Tìm kiếm theo tên sách..."
                    allowClear
                    enterButton={<><SearchOutlined /> Tìm kiếm</>}
                    size="large"
                    style={{ maxWidth: 500 }}
                    onSearch={(value) => setKeyword(value)}
                    onChange={(e) => {
                        if (!e.target.value) setKeyword('');
                    }}
                />
                <Segmented
                    options={[
                        { value: 'grid', icon: <AppstoreOutlined /> },
                        { value: 'table', icon: <UnorderedListOutlined /> },
                    ]}
                    value={viewMode}
                    onChange={(val) => setViewMode(val as string)}
                    size="large"
                />
            </div>

            {/* Content */}
            {isLoading ? (
                <div style={{ textAlign: 'center', padding: 80 }}>
                    <Spin size="large" tip="Đang tải sách..." />
                </div>
            ) : !books || books.length === 0 ? (
                <Empty
                    description="Không tìm thấy sách nào"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
            ) : viewMode === 'grid' ? (
                <Row gutter={[24, 24]}>
                    {books.map((book) => (
                        <Col key={book.bookId} xs={24} sm={12} md={8} lg={6}>
                            <BookCard book={book} />
                        </Col>
                    ))}
                </Row>
            ) : (
                <BookTable books={books} loading={isLoading} />
            )}
        </div>
    );
};

export default BookListPage;
