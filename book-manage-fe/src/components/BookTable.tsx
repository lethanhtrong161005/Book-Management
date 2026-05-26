import React from 'react';
import { Table, Tag, Button, Space } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { Book } from '../types/book';
import { useCart } from '../store/cartStore';

interface BookTableProps {
    books: Book[];
    loading?: boolean;
}

const BookTable: React.FC<BookTableProps> = ({ books, loading }) => {
    const navigate = useNavigate();
    const { addItem } = useCart();

    const columns = [
        {
            title: 'ID',
            dataIndex: 'bookId',
            key: 'bookId',
            width: 70,
        },
        {
            title: 'Tên sách',
            dataIndex: 'title',
            key: 'title',
            render: (title: string, record: Book) => (
                <a
                    onClick={() => navigate(`/books/${record.bookId}`)}
                    style={{ color: '#e94560', fontWeight: 500, cursor: 'pointer' }}
                >
                    {title}
                </a>
            ),
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            width: 150,
            render: (price: number) => (
                <span style={{ fontWeight: 600, color: '#ff6b6b' }}>
                    {price.toLocaleString('vi-VN')}₫
                </span>
            ),
        },
        {
            title: 'Tồn kho',
            dataIndex: 'stockQuantity',
            key: 'stockQuantity',
            width: 110,
            render: (qty: number) => (
                <Tag color={qty <= 0 ? 'red' : qty < 5 ? 'orange' : 'green'}>
                    {qty <= 0 ? 'Hết hàng' : qty}
                </Tag>
            ),
        },
        {
            title: 'Đã bán',
            dataIndex: 'soldCount',
            key: 'soldCount',
            width: 100,
        },
        {
            title: 'Hành động',
            key: 'action',
            width: 200,
            render: (_: unknown, record: Book) => (
                <Space>
                    <Button
                        type="primary"
                        size="small"
                        icon={<ShoppingCartOutlined />}
                        disabled={record.stockQuantity <= 0}
                        onClick={() => addItem(record, 1)}
                        style={{
                            background: record.stockQuantity <= 0 ? undefined : '#e94560',
                            border: 'none',
                            borderRadius: 6,
                        }}
                    >
                        Thêm
                    </Button>
                    <Button
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => navigate(`/books/${record.bookId}`)}
                        style={{ borderRadius: 6 }}
                    >
                        Chi tiết
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <Table
            columns={columns}
            dataSource={books}
            rowKey="bookId"
            loading={loading}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            style={{ borderRadius: 12, overflow: 'hidden' }}
        />
    );
};

export default BookTable;
