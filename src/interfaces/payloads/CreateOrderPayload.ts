interface ProductItem{
    quantity: number
    product_id: number
    product: string
}

interface CreateOrderPayload{
    products: ProductItem[]
    client_id: number
}

export default CreateOrderPayload