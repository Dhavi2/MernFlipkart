import axios from 'axios';
 import  * as from '../constants/productConstant.js';
const URL = "http://localhost:5000";
export const getProducts = async(dispatch) => {
    try{
    let response = await axios.get(`${URL}/productsdata`);
    console.log("Data of front from Pproduct api",response)
     dispatch({type:actionTypes.GET_PRODUCTS_SUCCESS,payload:})
    }catch(error){
console.log("Error while calling getProducts api",error.message)
dispatch({type:actionTypes.GET_PRODUCTS_FAIL,value:})
    }
}

let obj={
    config:{}
    data:[],
    headers:{},
    status:200,
    message:"Sucees"
}



{/*import axios from 'axios';
 import { GET_PRODUCTS_SUCCESS,GET_PRODUCTS_FAIL} from '../constants/productConstant';
const URL = "http://localhost:5000";
 export const productActions = () => async(dispatch) => {
    try{
       const data = await axios.get(`${URL}/productsdata`);
      // const {data} = await axios.get("http://localhost:6000/products")
       console.log("Data of front from ProductionAction Successfull Store ",data);
       dispatch({ type: GET_PRODUCTS_SUCCESS,payload:data})
    }catch(error){
        console.log("Error while calling getProducts",error)
         dispatch({ type: GET_PRODUCTS_FAIL,payload:error.message})
    }
 }

//dispatch are direactly call Reducer and type define type of request

// File: redux/actions/productActions.js
*/}
{/**import axios from 'axios';
// CHANGE 1: Naye action type ko import karo
import { 
    GET_PRODUCTS_REQUEST, 
    GET_PRODUCTS_SUCCESS,  
    GET_PRODUCTS_FAIL 
} from '../constants/productConstant';

// Aapka backend URL
const URL = "http://localhost:5000";

export const productActions = () => async (dispatch) => {
    try {
        // CHANGE 2: API call se THEEK PEHLE, REQUEST action dispatch karo
        // Isse reducer ko pata chal jaayega ki loading shuru karni hai.
        dispatch({ type: GET_PRODUCTS_REQUEST });

        // Aapka code bilkul sahi hai
        const data = await axios.get(`${URL}/productsdata`);
        console.log("Data of front from ProductionAction Successfull Store ", data);
        
        // Aapka SUCCESS dispatch
        dispatch({ type: GET_PRODUCTS_SUCCESS, payload: data });

    } catch (error) {
        console.log("Error while calling getProducts", error);
        // Aapka FAIL dispatch
        dispatch({ type: GET_PRODUCTS_FAIL, payload: error.message });
    }
}**/}