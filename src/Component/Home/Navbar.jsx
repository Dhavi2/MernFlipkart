import React from 'react';
import { Box,Typography } from '@mui/material';
import { styled } from '@mui/material/styles'; 
import { navData } from '../../Constants/data';
const Components = styled(Box)`
display:flex;
justify-content:space-between
`
const Container = styled(Box)`
padding:12px 10px;
`
const Text = styled(Typography)`
font-size: 14px;
`
const Navbar = () => {
    return(
        <Components>
{
    navData.map((data,index) => (
        <Container key={index}>
            <img src={data.url} alt="nav" style={{width:70}}/>
          <Text>{data.text}</Text>  
        </Container>
    ))
}
       </Components>
    )
}
export default Navbar