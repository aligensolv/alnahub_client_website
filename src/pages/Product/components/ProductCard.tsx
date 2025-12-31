import { Card, Button, Typography, Modal } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import Product from '../../../interfaces/Product';
import { primaryColor } from '../../../configs/colors';
import { useState } from 'react';

const { Text } = Typography;

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {

    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [addToCartModalVisible, setAddToCartModalVisible] = useState<boolean>(false);

    const handleAddToCart = (product: Product) => {
        setSelectedProduct(product);
        setAddToCartModalVisible(true);
    };

    const handleCancelAddToCart = () => {
        setSelectedProduct(null);
        setAddToCartModalVisible(false);
    };

    return (
        <>
            <Card
            hoverable
            size="small"
            style={{ borderRadius: '12px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}
            cover={<img src={product.image} alt={product.name} style={{ height: '140px', objectFit: 'contain', borderRadius: '10px 10px 0 0', padding: '20px' }} />}
            bodyStyle={{ borderBottom: `4px solid ${[primaryColor]}` }}
        >
            <div
                style={{
                    borderTop: `2px solid ${[primaryColor]}`,
                }}
            >
                <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontSize: '16px', fontWeight: 'bold' }}>{product.name}</Text>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <Button
                        type="primary"
                        icon={<ShoppingCartOutlined />}
                        onClick={() => handleAddToCart(product)}
                        style={{ width: '100%', background: primaryColor, borderColor: primaryColor }}
                    >
                        Add to Cart
                    </Button>
                </div>
            </div>
        </Card>

        <Modal
                title={`Add ${selectedProduct?.name} to Cart?`}
                open={addToCartModalVisible}
                onCancel={handleCancelAddToCart}
                okText="Add to Cart"
                cancelText="Cancel"
            >
                <p>Are you sure you want to add {selectedProduct?.name} to your cart?</p>
            </Modal>
        </>
    );
};

export default ProductCard;
