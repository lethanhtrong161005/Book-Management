import React from 'react';
import { Layout, Badge, Button, Space, Typography } from 'antd';
import { ShoppingCartOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../store/cartStore';

const { Header } = Layout;
const { Title } = Typography;

const AppHeader: React.FC = () => {
    const navigate = useNavigate();
    const { totalItems } = useCart();

    return (
        <Header
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                padding: '0 40px',
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
        >
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                <BookOutlined style={{ fontSize: 28, color: '#e94560' }} />
                <Title
                    level={3}
                    style={{
                        margin: 0,
                        color: '#fff',
                        fontWeight: 700,
                        letterSpacing: '-0.5px',
                        background: 'linear-gradient(135deg, #e94560, #ff6b6b)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    BookStore
                </Title>
            </Link>

            <Space size="large">
                <Button
                    type="text"
                    style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}
                    onClick={() => navigate('/')}
                >
                    Trang chủ
                </Button>
                <Badge
                    count={totalItems}
                    offset={[2, -4]}
                    style={{
                        backgroundColor: '#e94560',
                        boxShadow: '0 2px 8px rgba(233,69,96,0.4)',
                    }}
                >
                    <Button
                        type="text"
                        icon={<ShoppingCartOutlined style={{ fontSize: 22 }} />}
                        onClick={() => navigate('/cart')}
                        style={{
                            color: 'rgba(255,255,255,0.9)',
                            height: 44,
                            width: 44,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    />
                </Badge>
            </Space>
        </Header>
    );
};

export default AppHeader;
