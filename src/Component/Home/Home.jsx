  /* import React,{ useEffect } from 'react'
import Navbar from '../Home/Navbar';
import Banner from '../Home/Banner';
import Slider from '../Home/Slider';
import { Box,styled } from '@mui/material';
import { useDispatch,useSelector} from 'react-redux';
//import { getProducts } from '../../redux/actions/productActions';
import {productActions} from "../../../src/redux/actions/productActions"
const Component = styled(Box)`
padding:20px  10px;
background:#F2F2F2
`
const Home = () => {
   const flipkartproducts = useSelector(state => state.productActions);
console.log("Number of Item in Home Components",flipkartproducts)
//  const {flipkartproducts} ya ek object ha 

    //getProducts is function in reducer
    const  dispatch = useDispatch();
    useEffect(() => {
    const result =  dispatch(productActions());
        console.log("Dispatch Output:Par Home Componets", result);
    },[dispatch]);
    return(
        <>
        <div>
<Navbar/>
<Component>
    <Banner/>
    <Slider flipkartproducts={flipkartproducts}/>
 
</Component>
        </div>
        </>
    )
}
export default Home*/
//key={product.id}
/*Tera Redux store ek almirah hai jismein alag-alag drawers (reducers) hain.

Ek drawer hai getProducts

Uske andar ek bottle hai flipkartproducts

js
Copy
Edit
useSelector(state => state.getProducts) // drawer nikala
const { flipkartproducts } = ...  */
/*GoogleAI*/
// File: components/Home/Home.js

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// Apne action ko sahi se import karein
import { productActions } from "../../../src/redux/actions/productActions";

// Baaki saare imports
import Navbar from '../Home/Navbar';
import Banner from '../Home/Banner';
import Slider from '../Home/Slider';
import { Box, styled } from '@mui/material';

const Component = styled(Box)`
  padding: 20px 10px;
  background: #F2F2F2;
`;
const Home = () => {
  // CHANGE 1: useSelector ko theek karein.
  // Hum 'getProducts' reducer se saari cheezein (destructure karke) nikaal rahe hain.
  const { flipkartproducts, loading, error } = useSelector(state => state.getProducts);

  const dispatch = useDispatch();

  useEffect(() => {
    // Yeh line bilkul sahi hai
    dispatch(productActions());
  }, [dispatch]);

  // Console log ko behtar banayein
  console.log("Data from Redux in Home:", { flipkartproducts, loading, error });

  return (
    <>
      <div>
        <Navbar />
        <Component>
          <Banner />
          {/* CHANGE 2: Ab Slider ko data dene se pehle loading aur error check karein */}
          {
            loading ? <h2>Loading...</h2> : 
            error ? <h2>Error: {error}</h2> :
            <Slider flipkartproducts={flipkartproducts} />
          }
        </Component>
      </div>
    </>
  );
}

export default Home;