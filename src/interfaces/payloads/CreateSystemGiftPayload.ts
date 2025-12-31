import Product from "../Product";

interface CreateSystemGiftPayload {
    product: Product
    phone_number: string,
    quantity: number
}

export default CreateSystemGiftPayload