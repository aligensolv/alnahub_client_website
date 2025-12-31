import { Typography, Row, Col, Card } from 'antd';
import { GiftOutlined, UserOutlined } from '@ant-design/icons';
import Navbar from '../../components/navbar';
import { primaryColor } from '../../configs/colors';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const ChooseGiftSendType = () => {
    const navigate = useNavigate()

    const handleSendToSystem = () => {
        navigate('/gifts/send-to-system')
    };

    const handleSendToFriend = () => {
        navigate('/gifts/send-to-friend')
    };

    return (
        <>
            <Navbar />
            <div style={{ padding: '20px', background: '#f0f0f0', minHeight: '100vh' }}>
                <Title level={4} style={{ color: primaryColor, marginBottom: '40px', textAlign: 'center' }}>Choose Gift Type</Title>
                <Row gutter={[16, 16]} justify="center">
                    <Col xs={24} sm={12} lg={8}>
                        <Card
                            onClick={handleSendToSystem}
                            style={{
                                borderRadius: '12px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                height: '200px', // Adjust the height for larger boxes
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                border: `2px solid ${primaryColor}`,
                                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                            }}
                        >
                            <GiftOutlined style={{ fontSize: '64px', marginBottom: '10px', color: primaryColor  }} />
                            <Title level={4} style={{ marginBottom: '10px' }}>Send to System</Title>
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} lg={8}>
                        <Card
                            onClick={handleSendToFriend}
                            style={{
                                borderRadius: '12px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                height: '200px', // Adjust the height for larger boxes
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                border: `2px solid ${primaryColor}`,
                                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                            }}
                        >
                            <UserOutlined style={{ fontSize: '64px', marginBottom: '10px', color: primaryColor }} />
                            <Title level={4} style={{ marginBottom: '10px' }}>Send to Friend</Title>
                        </Card>
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default ChooseGiftSendType;
