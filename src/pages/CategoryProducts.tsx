import { useEffect, useState } from 'react';
import { Typography, Row, Col, Empty, Modal } from 'antd';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import { getProductsByCategory } from '../redux/features/product_reducer';
import Navbar from '../components/navbar';
import CustomFooter from '../components/footer';
import { primaryColor } from '../configs/colors';
import { ArrowLeftOutlined } from '@ant-design/icons';
import ProductCard from './Product/components/ProductCard';

const { Title } = Typography;

const CategoryProducts = () => {
    const dispatch = useAppDispatch();
    const { products } = useAppSelector(state => state.product_reducer);
    const { currentCategory } = useAppSelector(state => state.category_reducer);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [addToCartModalVisible, setAddToCartModalVisible] = useState<boolean>(false);

    useEffect(() => {
        dispatch(getProductsByCategory(
            +currentCategory!.id as number
        ));
    }, [dispatch, currentCategory]);

    const handleCancelAddToCart = () => {
        setSelectedProduct(null);
        setAddToCartModalVisible(false);
    };

    return (
        <>
            <Navbar />
            <div style={{ padding: '20px', background: '#f0f0f0' }}>
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '20px',
                        color: primaryColor
                    }}
                >
                    <ArrowLeftOutlined
                        style={{ cursor: 'pointer', marginRight: '10px' }}
                        onClick={() => window.history.back()}
                    />
                    <Title level={3} style={{ color: primaryColor, margin: 0 }}>{currentCategory?.name} Products</Title>
                </div>
                {products.length === 0 ? (
                    <Empty description="No products available" image={'/public/no_data.png'} />
                ) : (
                    <Row gutter={[16, 16]}>
                        {products.map(product => (
                            <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                                <ProductCard product={product} />
                            </Col>
                        ))}
                    </Row>
                )}
            </div>
            <CustomFooter />

            <Modal
                title={`Add ${selectedProduct?.name} to Cart?`}
                visible={addToCartModalVisible}
                // onOk={handleConfirmAddToCart}
                onCancel={handleCancelAddToCart}
                okText="Add to Cart"
                cancelText="Cancel"
            >
                <p>Add {selectedProduct?.name} to cart</p>
            </Modal>
        </>
    );
}

export default CategoryProducts;
