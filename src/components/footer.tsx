import { Layout, Row, Col, Typography, Divider } from 'antd';
import { primaryColor, secondaryColor } from '../configs/colors';
import { FacebookOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Footer } = Layout;
const { Text } = Typography;

const CustomFooter = () => {
    return (
        <Footer style={{ background: primaryColor, color: secondaryColor}}>
            <div style={{ textAlign: 'center' }}>
                <Row gutter={[16, 16]} justify="center">
                    <Col xs={24} sm={12} md={8} lg={8} xl={6}>
                        <div>
                            <Text strong style={{ fontSize: '24px', color: '#fff' }}>Alna Hub</Text>
                        </div>
                        <div style={{ marginTop: '20px' }}>
                            <Text style={{ color: '#fff' }}>Trygve Lies plass 5, Oslo, Norway</Text>
                        </div>
                    </Col>
                    <Col xs={24} sm={12} md={8} lg={8} xl={6}>
                        <Text style={{ fontSize: '20px', color: '#fff' }}>Follow Us</Text>
                        <div style={{ marginTop: '20px' }}>
                            <Link style={{ marginRight: '20px', color: '#fff' }} to={'https://www.facebook.com/p/AlnaHub-100083162470701'} target='_blank'><FacebookOutlined style={{ fontSize: '24px' }} /></Link>
                        </div>
                    </Col>
                    <Col xs={24} sm={12} md={8} lg={8} xl={6}>
                        <div>
                            <Text style={{ fontSize: '20px', color: '#fff' }}>© {new Date().getFullYear()} All Rights Reserved</Text>
                        </div>
                    </Col>
                    <Col xs={24} sm={12} md={8} lg={8} xl={6}>
                        <div>
                            <Link style={{ color: '#fff' }} to={''}>Privacy Policy</Link>
                        </div>
                        <div>
                            <Link style={{ color: '#fff' }} to={''}>Terms of Service</Link>
                        </div>
                    </Col>
                </Row>
                <Divider style={{ borderColor: secondaryColor, margin: '16px 0' }} />
                <div style={{ textAlign: 'center' }}>
                    <Text type="secondary" style={{ color: '#fff' }}>Designed and developed by Gensolv</Text>
                </div>
            </div>
        </Footer>
    );
}

export default CustomFooter;
