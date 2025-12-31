import { useEffect } from 'react';
import { Row, Col, Typography } from 'antd';
import CustomFooter from '../../components/footer';
import Navbar from '../../components/navbar';
import { primaryColor } from '../../configs/colors';
import { useAppDispatch, useAppSelector } from '../../hooks/hooks';
import { getAllProducts } from '../../redux/features/product_reducer';
import ProductCard from './components/ProductCard';

const { Title } = Typography;

const Products = () => {
    const dispatch = useAppDispatch();
    const { products } = useAppSelector(state => state.product_reducer);

    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    return (
        <>
            <Navbar />
            <div style={{ padding: '20px', background: '#f0f0f0' }}>
                <Title level={3} style={{ color: primaryColor, marginBottom: 20 }}>Our Products</Title>
                <Row gutter={[16, 16]}>
                    {products.map(product => (
                        <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                            <ProductCard product={product} />
                        </Col>
                    ))}
                </Row>
            </div>
            <CustomFooter />
        </>
    );
};

export default Products;
