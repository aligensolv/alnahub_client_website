import { useEffect, useState } from 'react';
import { Form, Input, Button, Typography, Space, Modal, Row, Col, Select, Card, InputNumber } from 'antd';
import { primaryColor } from '../../configs/colors';
import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import Navbar from '../../components/navbar';
import { useAppDispatch, useAppSelector } from '../../hooks/hooks';
import axios from 'axios';
import { baseUrl } from '../../configs/constants';
import { showSuccessNotification } from '../../utils/notifications';
import { useNavigate } from 'react-router-dom';
import { getAllProducts } from '../../redux/features/product_reducer';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;
const { Option } = Select;

const SendGiftToFriend = () => {
    const [form] = Form.useForm();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const navigate = useNavigate();

    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState(1); // Add state for quantity

    const products = useAppSelector(state => state.product_reducer.products);

    const dispatch = useAppDispatch();
    const [t] = useTranslation();

    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    const { client } = useAppSelector(state => state.client_reducer);

    const product = products.find(
        (product) => product.id == +selectedProduct
    );

    const onFinish = async (values) => {
        try {
            await axios.post(`${baseUrl}/gifts/friends`, {
                client_number: client?.phone_number,
                phone_numbers: values.phoneNumbers.map(phoneNumber => phoneNumber.phoneNumber),
                product: {
                    ...product,
                    quantity: quantity // Include quantity in the product object
                },
            });

            showSuccessNotification(t('gift_sent_successfully'));
            form.resetFields();
            navigate(-1);

        } catch (error) {
            showSuccessNotification(error.message);
        }
    };

    const handleModalOk = () => {
        setIsModalVisible(false);
        form.resetFields();
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
    };

    return (
        <div style={{ background: '#f0f0f0', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ padding: 20, display: 'flex', justifyContent: 'center' }}>
                <Card style={{ maxWidth: '100%', width: '100%', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
                    <Title level={2} style={{ color: primaryColor, textAlign: 'center' }}>{t('send_gift_to_friend')}</Title>
                    <Form
                        form={form}
                        name="sendGiftForm"
                        layout="vertical"
                        onFinish={onFinish}
                    >
                        <Form.Item name="product" label={t('select_product')} rules={[{ required: true, message: t('please_select_product') }]}>
                            <Select
                                style={{ width: '100%' }}
                                placeholder={t('select_product')}
                                value={selectedProduct}
                                onChange={value => setSelectedProduct(value)}
                            >
                                {products.map(product => (
                                    <Option key={product.id} value={product.id}>{product.name}</Option>
                                ))}
                            </Select>
                        </Form.Item>
                        {/* Quantity Input Field */}
                        <Form.Item name="quantity" label={t('quantity')} initialValue={1} rules={[{ required: true, message: t('please_enter_quantity')}]}>
                            <InputNumber min={1} value={quantity} onChange={value => setQuantity(value)} style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.List name="phoneNumbers">
                            {(fields, { add, remove }) => (
                                <>
                                    {fields.map((field) => (
                                        <Row key={field.key} gutter={[16, 0]} align="middle" style={{ marginBottom: '16px' }}>
                                            <Col flex="auto">
                                                <Form.Item
                                                    {...field}
                                                    name={[field.name, 'phoneNumber']}
                                                    fieldKey={[field.fieldKey, 'phoneNumber']}
                                                    rules={[{ required: true, message: t('enter_friend_phones') }]}
                                                >
                                                    <Input placeholder={t('enter_phone')} />
                                                </Form.Item>
                                            </Col>
                                            <Col>
                                                <Button type="text" onClick={() => remove(field.name)} icon={<CloseOutlined style={{ color: 'red' }} />} />
                                            </Col>
                                        </Row>
                                    ))}
                                    <Form.Item style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <Space>
                                            <Button onClick={() => add()} icon={<PlusOutlined />} style={{ background: primaryColor, color: 'white' }}>{t('add_phone_number')}</Button>
                                        </Space>
                                    </Form.Item>
                                </>
                            )}
                        </Form.List>
                        <Form.Item style={{ display: 'flex', width: '100%', justifyContent: 'end' }}>
                            <Button onClick={() => form.resetFields()} style={{ marginRight: '8px', flexGrow: 1 }}>{t('clear')}</Button>
                            <Button type="primary" htmlType="submit" style={{ background: primaryColor, flexGrow: 1 }}>Send</Button>
                        </Form.Item>
                    </Form>
                    <Modal
                        title={t('confirmation')}
                        visible={isModalVisible}
                        onOk={handleModalOk}
                        onCancel={handleModalCancel}
                    >
                    </Modal>
                </Card>
            </div>
        </div>
    );
};

export default SendGiftToFriend;
