import Category from "./Category"
import Product from "./Product"

interface CartItem{
    id: string
    product: Product
    category: Category
    quantity: number
}

export default CartItem