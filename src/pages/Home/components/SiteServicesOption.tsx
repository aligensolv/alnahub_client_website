import { Card, Col, Row, Typography } from 'antd';
import { primaryColor } from '../../../configs/colors';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const SiteServicesOptions = () => {
    const navigate = useNavigate();

    const handleSendGift = () => {
        navigate('/gifts/send-to-friend');
    };

    const handleGetFreeGift = () => {
        navigate('/gifts/get-free');
    };

    const [t] = useTranslation()

    return (
        <div style={{ padding: '20px' }}>
            <Row gutter={[16, 16]} justify="center">
            <Col xs={24} sm={12} md={8} lg={8}>
                    <Card
                        hoverable
                        style={{
                            borderRadius: '10px',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                            textAlign: 'center',
                            background: 'rgba(255, 255, 255, 0.7)',
                            border: `2px solid ${primaryColor}`,
                            minHeight: '100px',
                        }}
                    >
                        <img src="/icons8-subscription-64.png"  height={100} />
                        <Title level={3} style={{ marginBottom: '20px', color: primaryColor }}>
                            {t('breakfast_sub')} <br />
                            ( {t('soon')} )
                        </Title>
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={8} lg={8}>
                    <Card
                        hoverable
                        onClick={handleGetFreeGift}
                        style={{
                            borderRadius: '10px',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                            textAlign: 'center',
                            background: 'rgba(255, 255, 255, 0.7)',
                            border: `2px solid ${primaryColor}`,
                            minHeight: '100px',
                        }}
                    >
                        <img src="/icons8-coffe-break-48.png"  height={100} />
                        <Title level={3} style={{ marginBottom: '20px', color: primaryColor }}>{t('get_free_coffee')}</Title>
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={8} lg={8}>
                    <Card
                        hoverable
                        onClick={handleSendGift}
                        style={{
                            borderRadius: '10px',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                            textAlign: 'center',
                            background: 'rgba(255, 255, 255, 0.7)',
                            border: `2px solid ${primaryColor}`,
                            minHeight: '100px',
                        }}
                    >
                        <img src="/icons8-rainbow-100.png"  height={100} />
                        <Title level={3} style={{ marginBottom: '20px', color: primaryColor }}>{t('surprise_friend')}</Title>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}

export default SiteServicesOptions;
