import ApiInterface from "../ApiInterface";
import Product from "../Product";

interface ProductState extends ApiInterface{
    products: Product[],
    currentProduct: Product | null,
}

export default ProductState