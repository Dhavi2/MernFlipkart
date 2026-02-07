import React from 'react';
import Carousel from "react-multi-carousel";
import { styled } from '@mui/material';
import "react-multi-carousel/lib/styles.css";
import { bannerData } from '../../Constants/data';
const Image = styled("img")({
    width:"100%",
    height:300,
    
})

const responsive = {
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 1,
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 1,
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
    }
};


const Banner = (props) => {
    return(
        <Carousel responsive={responsive}
             swipeable={false}
            draggable={false}
             infinite={true}
               autoPlaySpeed={1000}
                transitionDuration={500}
             dotListClass="custom-dot-list-style"
  itemClass="carousel-item-padding-40-px" 
   containerClass="carousel-container"
     autoPlay={props.deviceType !== "mobile" ? true : false}
  >
            {
                bannerData.map((data,index) => (
                    <Image key={index} src={data.url} alt="banner"/>
                ))
            }
       
        </Carousel>
    )
}
export default Banner