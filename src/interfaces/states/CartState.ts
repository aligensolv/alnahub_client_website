import ApiInterface from "../ApiInterface"
import Cart from "../Cart"

interface CartState extends ApiInterface{
    cart: Cart
}

export default CartState