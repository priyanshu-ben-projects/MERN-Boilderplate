import Home from "../../features/home/pages/Home" 
import App from "../App"
import About from "../../features/about/pages/About"
import Contact from "../../features/contact/pages/Contact"
import NotFound from "../../features/not-found/pages/NotFound"

const publicRoutes = [
    {
        path:"/",
        element:<App/>,
        children:[  
            {
                path:"",
                element:<Home/>
            },
            {
                path:"about",
                element:<About/>
            },
            {
                path:"*",
                element:<NotFound/>
            },
            {
                path:"contact",
                element:<Contact/>
            }
        ]
    }
]

export default publicRoutes