import { combineReducers } from '@reduxjs/toolkit';
import category_reducer from './features/category_reducer';
import product_reducer from './features/product_reducer';
import client_reducer from './features/client_reducer';
import gift_reducer from './features/gift_reducer';
import cart_reducer from './features/cart_reducer';



const rootReducer = combineReducers({
    category_reducer,
    product_reducer,
    client_reducer,
    gift_reducer,
    cart_reducer
});

export default rootReducer;
