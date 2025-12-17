import { createContext } from "react";
import { products } from "../assets/assets";

export const ProductContext = createContext()

function ProductProvider({ children }) {
    const abc = {
        "name" : "Ankit",
        "course" : "mern"
    }
    const name = "Abhishek"
    return (
        <ProductContext.Provider value={{ name,products,abc }}>
            {children}
        </ProductContext.Provider>
    )
}


export default ProductProvider