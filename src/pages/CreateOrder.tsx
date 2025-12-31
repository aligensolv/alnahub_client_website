import { useState } from 'react';
import { Select, Button, Table, Typography } from 'antd';
import Navbar from '../components/navbar';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import { getProductsByCategory } from '../redux/features/product_reducer';
import CartItem from '../interfaces/CartItem';
import { clearCart, createOrder, pushToCart } from '../redux/features/cart_reducer';
import { primaryColor } from '../configs/colors';
import { showInfoNotification, showSuccessNotification } from '../utils/notifications';

const { Option } = Select;
const { Title } = Typography;

const CreateOrder = () => {
    // State variables
    const [selectedCategory, setSelectedCategory] = useState<string | null>();
    const [selectedProduct, setSelectedProduct] = useState('');

    const categories = useAppSelector(state => state.category_reducer.categories);
    const products =  useAppSelector(state => state.product_reducer.products);
    const cart =  useAppSelector(state => state.cart_reducer.cart);
    const cart_items: CartItem[] = cart.items
    const dispatch = useAppDispatch()

    // Handle add order record
    const handleAddOrderRecord = () => {
        if (selectedCategory && selectedProduct) {
            const category = categories.find(
                (category) => category.id == +selectedCategory
            )

            const product = products.find(
                (product) => product.id == +selectedProduct
            )
            const newRecord = {
                category: category,
                product: product,
                quantity: 1,
            };
            dispatch(
                pushToCart(newRecord)
            )
            setSelectedCategory(null);
            setSelectedProduct('');
        }
    };

    // Columns for order records table
    const columns = [
        {
            title: 'Category',
            dataIndex: ['category', 'name'],
            key: 'category',
        },
        {
            title: 'Product',
            dataIndex: ['product', 'name'],
            key: 'product',
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
        },
    ];

    // Handle category change
    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        dispatch(
            getProductsByCategory(+value)
        )
    };

    const { client } = useAppSelector(state => state.client_reducer)

    const handleCompleteOrder = async () => {
        if(!client){
            showInfoNotification('Please update phone number first')
            return
        }
        await dispatch(
            createOrder({
                client_id: client!.id,
                products: cart_items.map(item => ({
                  quantity: item.quantity,
                  product_id: item.product.id,
                  product: item.product.name
                }))
            })
        ).unwrap()
        .then(() => {
            showSuccessNotification('Order created successfully')
            dispatch(clearCart());
        }).catch((error: Error) => {
            showSuccessNotification(error.message)
        })
      };

    return (
        <>
            <Navbar />
            <div style={{ padding: '20px' }}>
            <Title level={3}>Create Order</Title>
            <div style={{ marginBottom: '20px' }}>
                <Select
                    style={{ width: 200, marginRight: '10px' }}
                    placeholder="Select category"
                    value={selectedCategory}
                    onChange={value => handleCategoryChange(value)}
                >
                    {categories.map(category => (
                        <Option key={category.id} value={category.id}>{category.name}</Option>
                    ))}
                </Select>
                <Select
                    style={{ width: 200, marginRight: '10px' }}
                    placeholder="Select product"
                    value={selectedProduct}
                    onChange={value => setSelectedProduct(value)}
                >
                    {selectedCategory && products.map(product => (
                        <Option key={product.id} value={product.id}>{product.name}</Option>
                    ))}
                </Select>
                <Button type="primary" onClick={handleAddOrderRecord} style={{ background: primaryColor }}>Add Item</Button>
            </div>
            <div>
                <Title level={4}>Order Records</Title>
                <Table
                    dataSource={cart_items}
                    columns={columns}
                    pagination={false}
                    bordered
                    style={{
                        boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px',
                        borderRadius: '10px',
                    }}
                />
            </div>
            <div
                style={{ marginTop: '20px'}}
            >
                <Title level={4}>Total Price: {cart.total_price}</Title>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'end' }}>
                <Button type="primary" style={{ background: primaryColor }} onClick={handleCompleteOrder}>Create Order</Button>
            </div>
        </div>
        </>
    );
};

export default CreateOrder;
