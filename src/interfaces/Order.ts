import Client from "./Client"
import OrderProduct from "./OrderProduct"

export enum OrderStatus{
    pending,
    rejected,
    completed
}

interface Order {
    id: number
    client: Client
    products: OrderProduct[]
    total_price: number
    status: OrderStatus
    created_at: string
}

export default Order