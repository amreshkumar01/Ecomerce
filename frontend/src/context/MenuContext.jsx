import React, { createContext, useState } from "react";  
import { product } from "../assets/assets";

// createContext → Creates a global store.

// useState → Stores and updates data.

// product → Your product array coming from assets file.

export const MenuContext = createContext();    //This creates a global container.
// This box will store products.
const MenuContextProvider = ({ children }) => {

// This is a wrapper component.

// children means:
// 👉 Whatever component you wrap inside this provider.


// products → Current product list
// setProducts → Function to update products
// Initial value = product (imported array)
// So now your products are stored in state.
  const [products, setProducts] = useState(product);
  
  
//   This is the most important line 🔥

// You are sending:

// products
// setProducts


// To all components wrapped inside this provider.

  return (
    //Now you can use: products setProducts inside this component
    <MenuContext.Provider value={{ products, setProducts}}>
      {/* All wrapped components can now access products. */}
      {children}     
    </MenuContext.Provider>
  );
};

// So you can use it in main.jsx or App.jsx.
export default MenuContextProvider;

//  useContext(MenuContext)

// This reads data from the global box 📦. 
