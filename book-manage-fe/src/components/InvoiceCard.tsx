import React from 'react';
import { Card, Descriptions, Typography } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';

const { Text } = Typography;

interface InvoiceCardProps {
    invoiceId: number;
    issuedDate: string;
    pdfUrl: string;
    totalAmount: number;
}

const InvoiceCard: React.FC<InvoiceCardProps> = ({ invoiceId, issuedDate, pdfUrl, totalAmount }) => {
    return (
        <Card
            title={
                <span>
                    <FileTextOutlined style={{ marginRight: 8, color: '#e94560' }} />
                    Hóa đơn #{invoiceId}
                </span>
            }
            style={{
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'linear-gradient(145deg, #1e1e2e, #252540)',
            }}
        >
            <Descriptions column={1} labelStyle={{ fontWeight: 600 }}>
                <Descriptions.Item label="Mã hóa đơn">{invoiceId}</Descriptions.Item>
                <Descriptions.Item label="Ngày xuất">
                    {new Date(issuedDate).toLocaleString('vi-VN')}
                </Descriptions.Item>
                <Descriptions.Item label="Tổng tiền">
                    <Text strong style={{ color: '#e94560', fontSize: 16 }}>
                        {totalAmount.toLocaleString('vi-VN')}₫
                    </Text>
                </Descriptions.Item>
                <Descriptions.Item label="PDF">
                    <a href={pdfUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#e94560' }}>
                        {pdfUrl}
                    </a>
                </Descriptions.Item>
            </Descriptions>
        </Card>
    );
};

export default InvoiceCard;
