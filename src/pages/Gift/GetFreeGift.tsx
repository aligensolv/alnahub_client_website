import { useEffect, useState } from 'react';
import { Typography, Input, Button, Modal, Row, Col, Select, Divider, InputNumber, Form } from 'antd';
import { primaryColor } from '../../configs/colors';
import Navbar from '../../components/navbar';
import { useAppDispatch, useAppSelector } from '../../hooks/hooks';
import { checkAvailableFreeCoffee } from '../../redux/features/gift_reducer';
import { getAllProducts } from '../../redux/features/product_reducer';
import { baseUrl } from '../../configs/constants';
import axios from 'axios';
import { showSuccessNotification } from '../../utils/notifications';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;
const { Option } = Select;

const GetFreeCoffee = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);


    const products = useAppSelector(state => state.product_reducer.products);
    const dispatch = useAppDispatch()
    const [phoneNumber, setPhoneNumber] = useState('');
    const [quantity, setQuantity] = useState(1); // Add state for quantity
    const [t] = useTranslation();

    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    const handleModalOk = async () => {
        try {
            await axios.post(`${baseUrl}/gifts/requests`, {
                sender: phoneNumber,
                product: product,
                quantity: quantity
            });

            showSuccessNotification(t('gift_requested'));
            setIsModalVisible(false);
            // navigate(-1);

        } catch (error) {
            showSuccessNotification(error.message);
        }
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
    };
    
    const [selectedProduct, setSelectedProduct] = useState('');



    const handlePhoneNumberChange = (e) => {
        setPhoneNumber(e.target.value);
    };


    const product = products.find(
        (product) => product.id == +selectedProduct
    )

    const handleProductChange = (value) => {
        console.log(value);
        
        setSelectedProduct(value);

        const product = products.find(
            (product) => product.id == value
        )
    

        if(product != undefined){
            console.log(product);
            
            dispatch(
                checkAvailableFreeCoffee(product.id.toString())
            )
        }
    };

    const available_free_gifts = useAppSelector(state => state.gift_reducer.available_free_gifts)

    return (
        <div
            style={{ background: '#f0f0f0', minHeight: '100vh' }}
        >
            <Navbar />
            <div style={{ padding: '20px',}}>
            <Title level={4} style={{ color: primaryColor, marginBottom: '40px' }}>{t('get_free_gift')}</Title>

            <Row gutter={[16, 16]} justify="space-between">
                    <Col xs={24}>
                        <Select placeholder={t('select_product')} style={{ width: '100%' }} value={selectedProduct} onChange={handleProductChange}>
                            {products.map(product => (
                                <Option key={product.id} value={product.id}>{product.name}</Option>
                            ))}
                        </Select>
                    </Col>
                </Row>

                <Form.Item name="quantity" style={{ marginBottom: '20px', marginTop: '20px' }}  initialValue={1} rules={[{ required: true, message: t('enter_quantity') }]}>
                    <InputNumber min={1} placeholder={t('quantity')} value={quantity} onChange={value => setQuantity(value)} style={{ width: '100%' }} />
                </Form.Item>
                <Divider />
                <Row gutter={[16,16]}>
                    <Col xs={24}>
                        {
                            selectedProduct != null && selectedProduct.length != 0 ? 
                            (<Title level={4}>
                                {t('free_gift_counter',{
                                    free_gift_counter: available_free_gifts,
                                    product_name: product?.name
                                })}
                            </Title>) : (
                                <Title level={4}>
                                    {t('select_product_first')}
                                </Title>
                            )
                        }
                    </Col>
                </Row>
                <Divider />
                <Row gutter={[8, 8]}>
    
                    <Col xs={24} sm={12} md={8} lg={6}>
                        <Input placeholder={t('phone_number')} value={phoneNumber} onChange={handlePhoneNumberChange} />
                    </Col>
                    <Col xs={24} sm={12} md={8} lg={6}>
                        <Button type="primary" disabled={!phoneNumber} style={{ background: primaryColor,color: 'white' }} onClick={() => setIsModalVisible(true)}>
                            {t('get_gift')}
                        </Button>
                    </Col>
                </Row>
                <Modal
                    title={t('confirmation')}
                    visible={isModalVisible}
                    onOk={handleModalOk}
                    onCancel={handleModalCancel}
                >
                </Modal>
            </div>
        </div>
    );
}

export default GetFreeCoffee;
