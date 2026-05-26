import React from 'react';
import { Descriptions, Tag, Table } from 'antd';
import type { CartItem } from '../store/cartStore';

interface OrderSummaryProps {
    items: CartItem[];
    totalAmount: number;
    customerId?: number;
}

const statusColor: Record<string, string> = {
    CREATED: 'blue',
    PENDING_PAYMENT: 'orange',
    PAID: 'green',
    PROCESSING: 'cyan',
};

const OrderSummary: React.FC<OrderSummaryProps> = ({ items, totalAmount, customerId }) => {
    const columns = [
        {
            title: 'Tên sách',
            dataIndex: ['book', 'title'],
            key: 'title',
        },
        {
            title: 'Đơn giá',
            dataIndex: ['book', 'price'],
            key: 'price',
            render: (price: number) => `${price.toLocaleString('vi-VN')}₫`,
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
            key: 'quantity',
        },
        {
            title: 'Thành tiền',
            key: 'lineTotal',
            render: (_: unknown, record: CartItem) =>
                `${(record.book.price * record.quantity).toLocaleString('vi-VN')}₫`,
        },
    ];

    return (
        <div>
            <Descriptions
                title="Thông tin đơn hàng"
                bordered
                column={1}
                style={{ marginBottom: 24 }}
                labelStyle={{ fontWeight: 600, width: 160 }}
            >
                {customerId && (
                    <Descriptions.Item label="Mã khách hàng">{customerId}</Descriptions.Item>
                )}
                <Descriptions.Item label="Số sản phẩm">
                    <Tag color="blue">{items.length} loại sách</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Tổng tiền">
                    <span style={{ fontSize: 18, fontWeight: 700, color: '#e94560' }}>
                        {totalAmount.toLocaleString('vi-VN')}₫
                    </span>
                </Descriptions.Item>
            </Descriptions>

            <Table
                columns={columns}
                dataSource={items}
                rowKey={(record) => record.book.bookId}
                pagination={false}
                size="small"
                summary={() => (
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={3}>
                            <strong>Tổng cộng</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={1}>
                            <strong style={{ color: '#e94560' }}>
                                {totalAmount.toLocaleString('vi-VN')}₫
                            </strong>
                        </Table.Summary.Cell>
                    </Table.Summary.Row>
                )}
            />
        </div>
    );
};

export { statusColor };
export default OrderSummary;
