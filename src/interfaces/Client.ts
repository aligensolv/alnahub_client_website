import ClientCategoryPurchase from "./ClientCategoryPurchase"
import Order from "./Order"

interface Client {
    id: number
    phone_number: string
    category_purchases: ClientCategoryPurchase[]
    orders: Order[]
}

export default Client