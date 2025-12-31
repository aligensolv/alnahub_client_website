import CartItem from "./CartItem"

interface Cart{
    items: CartItem[],
    total_price: number
}

export default Cart