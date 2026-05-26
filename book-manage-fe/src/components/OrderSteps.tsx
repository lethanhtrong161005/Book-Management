import React from 'react';
import { Steps } from 'antd';
import {
    ShoppingCartOutlined,
    SolutionOutlined,
    CreditCardOutlined,
    FileDoneOutlined,
    CheckCircleOutlined,
} from '@ant-design/icons';

interface OrderStepsProps {
    current: number;
}

const OrderSteps: React.FC<OrderStepsProps> = ({ current }) => {
    return (
        <Steps
            current={current}
            style={{ marginBottom: 32 }}
            items={[
                {
                    title: 'Giỏ hàng',
                    icon: <ShoppingCartOutlined />,
                    description: 'Chọn sách',
                },
                {
                    title: 'Đặt hàng',
                    icon: <SolutionOutlined />,
                    description: 'Xác nhận đơn',
                },
                {
                    title: 'Thanh toán',
                    icon: <CreditCardOutlined />,
                    description: 'Thanh toán online',
                },
                {
                    title: 'Xử lý',
                    icon: <FileDoneOutlined />,
                    description: 'Xuất hóa đơn',
                },
                {
                    title: 'Hoàn tất',
                    icon: <CheckCircleOutlined />,
                    description: 'Đặt hàng thành công',
                },
            ]}
        />
    );
};

export default OrderSteps;
