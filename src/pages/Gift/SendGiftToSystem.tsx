// import { useEffect, useState } from 'react';
// import { Typography, Row, Col, Select, Input, Button, Divider } from 'antd';
// import { useAppDispatch, useAppSelector } from '../../hooks/hooks';
// import { primaryColor } from '../../configs/colors';
// import Navbar from '../../components/navbar';
// import { getAllProducts} from '../../redux/features/product_reducer';
// import { createSystemGift } from '../../redux/features/gift_reducer';
// import { showErrorNotification, showSuccessNotification } from '../../utils/notifications';

// const { Title } = Typography;
// const { Option } = Select;

// const SendGiftToSystem = () => {
//     const [selectedProduct, setSelectedProduct] = useState('');
//     const [phoneNumber, setPhoneNumber] = useState('');

//     const products = useAppSelector(state => state.product_reducer.products);
//     const dispatch = useAppDispatch()

//     useEffect(() => {
//         dispatch(getAllProducts());
//     }, [dispatch]);


//     const handleProductChange = (value) => {
//         setSelectedProduct(value);
//     };

//     const handlePhoneNumberChange = (e) => {
//         setPhoneNumber(e.target.value);
//     };


//     const product = products.find(
//         (product) => product.id == +selectedProduct
//     )


//     const handleSendToSystem = async () => {
//         if(!phoneNumber || !product) return

//         await dispatch(
//             createSystemGift({
//                 phone_number: phoneNumber,
//                 product: product,
//                 quantity: 1
//             })
//         ).unwrap()
//         .then(() => {
//             showSuccessNotification('Gift sent successfully');
//             setPhoneNumber('');
//         }).catch((error: Error) => {
//             showErrorNotification(error.message);
//         })
        
//     };

//     return (
//         <>
//             <Navbar />
//             <div style={{ padding: '20px', background: '#f0f0f0', minHeight: '100vh' }}>
//                 <Title level={3} style={{ color: primaryColor }}>Send Gift to System</Title>
//                 <Row gutter={[16, 16]} justify="space-between">
//                     <Col xs={24}>
//                         <Select placeholder="Select Product" style={{ width: '100%' }} value={selectedProduct} onChange={handleProductChange}>
//                             {products.map(product => (
//                                 <Option key={product.id} value={product.id}>{product.name}</Option>
//                             ))}
//                         </Select>
//                     </Col>
//                 </Row>
//                 <Divider />
//                 <Row gutter={[8, 8]}>
    
//                     <Col xs={24} sm={12} md={8} lg={6}>
//                         <Input placeholder="Phone Number" value={phoneNumber} onChange={handlePhoneNumberChange} />
//                     </Col>
//                     <Col xs={24} sm={12} md={8} lg={6}>
//                         <Button type="primary" onClick={handleSendToSystem} disabled={!phoneNumber} style={{ background: primaryColor,color: 'white' }}>Send to System</Button>
//                     </Col>
//                 </Row>
//             </div>
//         </>
//     );
// };

// export default SendGiftToSystem;
