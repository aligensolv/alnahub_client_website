import { useEffect } from 'react';
import { Typography, Row, Col, Card } from 'antd';
import { useAppDispatch, useAppSelector } from '../../../hooks/hooks';
import { getAllCategories, setCurrentCategory } from '../../../redux/features/category_reducer';
import Navbar from '../../../components/navbar';
import CustomFooter from '../../../components/footer';
import { primaryColor} from '../../../configs/colors';
import Category from '../../../interfaces/Category';
import { useNavigate } from 'react-router-dom';
import { ArrowRightOutlined } from '@ant-design/icons';

const { Title } = Typography;

const AllCategories = () => {
    const categories = useAppSelector(state => state.category_reducer.categories)
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(getAllCategories())
    }, [dispatch]);
    const navigate = useNavigate()

    const navigateToCategoryProducts = (category: Category) => {
        dispatch(
            setCurrentCategory(category)
        )
        navigate(`/categories/${category.id}/products`,)
    };

    return (
        <>
            <Navbar />
            <div style={{ padding: '40px', background: '#f0f0f0', minHeight: '100vh'}}>
                <Title level={3} style={{ color: primaryColor, marginBottom: '20px' }}>All Categories</Title>
                <Row gutter={[16, 16]} justify="center">
                    {categories.map(category => (
                        <Col key={category.id} xs={24} sm={12} md={8} lg={6}>
                            <Card
                            onClick={() => navigateToCategoryProducts(category)}
                                hoverable
                                style={{ borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                                cover={<img src={category.image} alt={category.name} style={{ height: '160px', objectFit: 'contain', borderRadius: '10px 10px 0 0', padding: '20px' }} />}
                                bodyStyle={{ padding: '20px', borderTop: `1px solid ${primaryColor}` }}
                            >
                                <Title level={4} style={{ color: primaryColor, marginBottom: 0 }}>{category.name}</Title>
                                    <div
                                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
                                    >
                                        <p style={{ color: '#666' }}>Explore our {category.name.toLowerCase()} collection</p>
                                        <ArrowRightOutlined style={{ color: primaryColor }} />
                                    </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
            <CustomFooter />
        </>
    );
}

export default AllCategories;
