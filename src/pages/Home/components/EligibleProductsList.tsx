import { Typography, Row, Col, Checkbox, Button, InputNumber, List, Avatar, Card } from 'antd';
import { primaryColor } from '../../../configs/colors';
import { useAppDispatch, useAppSelector } from '../../../hooks/hooks';
import { useEffect, useState } from 'react';
import { getAllProducts } from '../../../redux/features/product_reducer';
import { createOrder } from '../../../redux/features/cart_reducer';
import Product from '../../../interfaces/Product';
import { showErrorNotification, showSuccessNotification } from '../../../utils/notifications';
import { createSystemGift } from '../../../redux/features/gift_reducer';
import { logoutClient } from '../../../redux/features/client_reducer';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const EligibleProductsList = () => {
    const products = useAppSelector(state => state.product_reducer.products);
    const client = useAppSelector(state => state.client_reducer.client);

    const [selectedProducts, setSelectedProducts] = useState<{ product: Product, quantity: number }[]>([]);
    const dispatch = useAppDispatch();

    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    const handleCheckboxChange = (product: Product) => {
        const existingIndex = selectedProducts.findIndex(item => item.product.id === product.id);
        if (existingIndex === -1) {
            setSelectedProducts([...selectedProducts, { product: product, quantity: 1 }]);
        } else {
            const updatedProducts = selectedProducts.filter(item => item.product.id !== product.id);
            setSelectedProducts(updatedProducts);
        }
    };

    const handleQuantityChange = (productId: number, quantity: number) => {
        const updatedProducts = selectedProducts.map(item => {
            if (item.product.id === productId) {
                return { ...item, quantity };
            }
            return item;
        });
        setSelectedProducts(updatedProducts);
    };

    const sendOrder = async () => {
        try {
            const orderProducts = selectedProducts.map(item => ({
                product: item.product.name,
                quantity: item.quantity,
                product_id: item.product.id,
                free_gift_counter: item.product.free_gift_counter
            }));
            await dispatch(createOrder({ products: orderProducts, client_id: client!.id }));
            showSuccessNotification(t('order_sent_success'));
            setSelectedProducts([]);
            
            dispatch(logoutClient());
            navigate('/');
        } catch (error) {
            showErrorNotification(error.message);
        }
    };

    const handleSendToSystem = async () => {
        try {
            for (const item of selectedProducts) {
                await dispatch(createSystemGift({ 
                    phone_number: client!.phone_number, 
                    product: item.product,
                    quantity: item.quantity
                }));
            }
            showSuccessNotification(t('gift_send_success'));
            dispatch(logoutClient());
            navigate('/');
        } catch (error) {
            showErrorNotification(error.message);
        }
    };

    return (
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundImage: 'url(/path/to/your/background/image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <Card style={{ background: 'rgba(255, 255, 255, 0.7)', borderRadius: '12px', padding: '20px', width: '100%', maxWidth: '1200px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
                <Title level={3} style={{ color: 'black' }}>{t('featured_products')}</Title>
                <Row gutter={[16, 16]}>
                    <Col xs={24}>
                        <List
                            itemLayout="horizontal"
                            dataSource={products}
                            renderItem={product => (
                                <>
                                    <List.Item
                                    actions={[
                                        <Checkbox
                                            checked={selectedProducts.some(item => item.product.id === product.id)}
                                            onChange={() => handleCheckboxChange(product)}
                                        />
                                    ]}
                                >
                                    <List.Item.Meta
                                        avatar={<Avatar src={product.image} size="large" />}
                                        title={
                                            <Title level={5}>
                                                {product.name}
                                            </Title>
                                        }
                                        description={client.category_purchases.map(purchase => (
                                            purchase.product.id === product.id && (
                                                <span key={purchase.product.id}>
                                                    {purchase.purchase_count} / {product.free_gift_counter}
                                                </span>
                                            )
                                        ))}
                                    />
                                </List.Item>

                                {
                                    selectedProducts.some(item => item.product.id === product.id) && (
                                        <InputNumber
                                            key={product.id}
                                            inputMode='numeric'
                                            pattern='[0-9]*'
                                            min={1}
                                            defaultValue={1}
                                            style={{ width: '100%' }}
                                            onChange={(value) => handleQuantityChange(product.id, value as number)}
                                        />
                                    )
                                }
                                </>
                            )}
                        />
                    </Col>
                    <Col xs={24} style={{ display: 'flex' }}>
                        <Button type="primary" style={{ background: primaryColor, marginRight: 4, flex: 1 }} onClick={sendOrder}>Send</Button>
                        <Button type="primary" onClick={handleSendToSystem} style={{ background: primaryColor, color: 'white', flex: 1 }}>Kaffe på vent</Button>
                    </Col>
                </Row>
            </Card>
        </div>
    );
}

export default EligibleProductsList;
