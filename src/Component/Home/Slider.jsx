import React from 'react';
//import Carousel from 'react-multi-carousel';

/*const responsive = {
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 5,
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 2,
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
    }
};*/



   
/*<h1>Silder Component</h1>*part 5 
const Slider = ({flipkartproducts}) => {
      console.log("Slide component render ho gaya 🚀","products:", flipkartproducts);
  return (
   <>
   <h1>Silder Component</h1>
   {/* <Carousel responsive={responsive}>*/
   /* {
        Array.isArray(flipkartproducts) && flipkartproducts.map((item, index) => { 
          console.log(`🖼️ Product Name: ${item.title.shrtTitle}`,typeof flipkartproducts);
          console.log(`📸 Image URL: ${item.url}`);
         return (
           <div
            key={index}
            style={{ width: "100%", height: "auto", padding: 10 }}
          >
           
            <img
              src={item.url} // ✅ Correct: item.url
              alt={item.title.shortTitle}
              style={{ width: "100%", height: "auto" }}
            />
            <p>{item.title.shortTitle}</p>
            
            <h1>{item.title.shortTitle}</h1>
        
            </div>
         )
            
})
      }
   {/**  </Carousel> }
   </>
  );
};

export default Slider;*/


/** code explain {
  Array.isArray(flipkartproducts) && flipkartproducts.map((item, index) => (
🧒:
"Yeh check karta hai ki flipkartproducts array hai ya nahi. Agar hai to .map() use karke uske andar ke sab products ko ek ek karke render karta hai." */
 // File: components/Home/Slider.js


import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css'; // Carousel ki styling ke liye zaroori
import { Box, Typography, styled } from '@mui/material';

// Carousel ko batane ke liye ki alag-alag screen size par kitne item dikhane hain
const responsive = {
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 5,
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 2,
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
    }
};

const Image = styled('img')({
    width: 'auto',
    height: 150
});

const Text = styled(Typography)`
    font-size: 14px;
    margin-top: 5px;
`;

const Slider = ({ flipkartproducts }) => {
    
    // Yahan flipkartproducts ab ek saaf array hai!
    console.log("Data received in Slider component:", flipkartproducts);

    return (
        <Box>
            {/* CHANGE 1: Humne Carousel ko chalu kar diya hai */}
            <Carousel
                responsive={responsive}
                swipeable={false}
                draggable={false}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={4000}
                keyBoardControl={true}
                slidesToSlide={1}
                dotListClass="custom-dot-list-style"
                itemClass="carousel-item-padding-40-px"
                containerClass="carousel-container"
            >
                {/* Check zaroori hai ki array khaali na ho */}
                {
                   Array.isArray(flipkartproducts) && flipkartproducts.map(product => (
                        // CHANGE 2: 'key' ke liye humne 'index' ki jagah product ki unique 'id' use ki hai
                        <Box key={product.id} textAlign="center" style={{ padding: '25px 15px' }}>
                            <Image src={product.url} alt="product" />
                            <Text style={{ fontWeight: 600, color: '#212121' }}>{product.title.shortTitle}</Text>
                            <Text style={{ color: 'green' }}>{product.discount}</Text>
                            <Text style={{ color: '#212121', opacity: '.6' }}>{product.tagline}</Text>
                        </Box>
                    ))
                }
            </Carousel>
        </Box>
    );
};

export default Slider;