
/*import * as actionType from  '../constants/productConstant';
const initialState = {
  flipkartproducts:[],
  loading:false,
  error:null
}
export const getProductsReducer = (state = initialState,action) => {
  switch(action.type){
    /*Agar API se data successfully aa gaya, to use flipkartproducts me store kar do.
    case actionType.GET_PRODUCTS_SUCCESS:
  return { flipkartproducts: action.payload }
    */
   /* case actionType.GET_PRODUCTS_SUCCESS:
      return{flipkartproducts:action.payload}
      case actionType.GET_PRODUCTS_FAIL:
        return{error:action.payload}
        default:
          return state;
  }
}*/
// File: reducers/productReducer.js
//** GOOgle AI */
import * as actionType from '../constants/productConstant';

// Shuruaati state, jismein sab kuch hai
const initialState = {
  flipkartproducts: [],
  loading: false,
  error: null
};

/**
 * Reducer function for handling product-related actions.
 * @param {object} state - The current state.
 * @param {object} action - The dispatched action.
 * @returns {object} The new state.
 */
export const getProductsReducer = (state = initialState, action) => {
  switch (action.type) {
    
    // Case 1: Jab data fetch karna SHURU ho
    case actionType.GET_PRODUCTS_REQUEST:
      return {
        ...state, // Pehle puraane state ko copy karo
        loading: true, // Loading spinner dikhane ke liye isko 'true' karo
        error: null // Pichle kisi bhi error ko saaf kar do
      };

    // Case 2: Jab data SAFALTA se fetch ho jaaye
    case actionType.GET_PRODUCTS_SUCCESS:
      return {
        ...state, // Puraane state ko copy karo
        loading: false, // Loading spinner ab band kar do
        // `action.payload` poora response hai, hamein sirf `products` array chahiye
        // Jo `data` key ke andar hai
        flipkartproducts: action.payload.data.products 
      };

    // Case 3: Jab data fetch karte samay KOI ERROR aa jaaye
    case actionType.GET_PRODUCTS_FAIL:
      return {
        ...state, // Puraane state ko copy karo
        loading: false, // Loading spinner band kar do
        error: action.payload // Error message ko state mein save karo
      };

    // Default Case: Agar action match na ho, toh state jaisa hai waisa hi rakho
    default:
      return state;
  }
};
/*Yeh naya code ek samajhdaar manager ki tarah kaam karta hai. Yeh na sirf samaan (data) aane par use sahi jagah rakhta hai, balki intezaar karte samay light ON karta hai aur galti hone par use likh bhi leta hai. Aur sabse zaroori baat, yeh kabhi bhi puraane samaan ko fekta nahi, bas uski copy banakar usmein badlaav karta hai (...state).*/