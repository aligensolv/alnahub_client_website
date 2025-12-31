import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/Home/Home";
import SendGiftToFriend from "./pages/Gift/SendGiftToFriend";
import GetFreeCoffee from "./pages/Gift/GetFreeGift";
import AllCategories from "./pages/Home/components/AllCategories";
import CategoryProducts from "./pages/CategoryProducts";
import Products from "./pages/Product/Products";
import NotFound from "./pages/NotFound";
import CreateOrder from "./pages/CreateOrder";
import ChooseGiftSendType from "./pages/Gift/ChooseSendGiftType";


const router =  createBrowserRouter([
    {
        path: "/",
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "categories",
                children: [
                    {
                        index: true,
                        element: <AllCategories />
                    },
                    {
                        path: ":id/products",
                        element: <CategoryProducts />
                    }
                ]
            },
            {
                path: "gifts",
                children: [
                    {
                        path: "send-to-friend",
                        element: <SendGiftToFriend />
                    },
                    {
                        path: "get-free",
                        element: <GetFreeCoffee />
                    },
                    {
                        path: 'choose',
                        element: <ChooseGiftSendType />
                    }
                ]
            },
            {
                path: "products",
                element: <Products />
            },
            {
                path: "orders/create",
                element: <CreateOrder />
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    },
])

export default router