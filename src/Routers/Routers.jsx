import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login/Login";
import App from "../App";
import Products from "../pages/Products/Products";
import Category from "../pages/Category/Category";
import Discount from "../pages/Discount/Discount";
import Size from "../pages/Size/Size";
import Colors from "../pages/Colors/Colors";
import Questions from "../pages/Questions/Questions";
import Contacts from "../pages/Contacts/Contacts"
import Team from "../pages/Team/Team";
import News from "../pages/News/News";
export const MyRouter = createBrowserRouter([
{
    path:"/login",
    element:<Login/>
},
{
    path:"/",
    element:<App/>,
    children:[{
        index:true,
        element:<Products/>
    },{
        path:"/category",
        element:<Category/>
    },{
        path:"/discount",
        element:<Discount/>
    },
    {
        path:"/size",
        element:<Size/>
    },
    {
        path:"/colors",
        element:<Colors/>
    },
    {
        path:"/faq",
        element:<Questions/>
    },
    {
        path:"/contact",
        element:<Contacts/>
    },
    {
        path:"/team",
        element:<Team/>
    },{
        path:"/news",
        element:<News/>
    }]
}

])