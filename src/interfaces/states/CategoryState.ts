import ApiInterface from "../ApiInterface";
import Category from "../Category";

interface CategoryState extends ApiInterface{
    categories: Category[],
    currentCategory: Category | null
}

export default CategoryState