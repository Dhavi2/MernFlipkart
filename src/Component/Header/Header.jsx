 import React from 'react'
import Toolbar from '@mui/material/Toolbar';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import  Typography from '@mui/material/Typography';
import  {styled} from '@mui/material/styles';
import Search from './Search';
import CustomButtons from './CustomButtons';

const StyledHeader = styled(AppBar)`
background:#2874f0;
height:55px;
`
const Components = styled(Box)`
     margin-left:12%;
     line-height:0
`
const SubHeading = styled(Typography)`
 font-size:10px;
 font-size:
`
const PlusImage = styled('img')({
    width:10,
    height:10,
    marginLeft:4
})
const CustomButtonWrapper = styled(Box)`
margin: 0 5% 0 auto;

`
 const Header=() => {
    const logOut = 'https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/flipkart-plus_8d85f4.png'
     const subURL = 'https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/plus_aef861.png';
    return(
<>
    <StyledHeader>
   <Toolbar styled={{minHeight:55}}>
    <Components>
<img src= {logOut} alt="logo" style={{width:75}}/>
<Box sx = {{display:'flex', alignItems: 'center'}}>
    <SubHeading>Explore&nbsp;
        <Box component="span" sx={{color:'#FFE500'}}>Plus</Box>
        </SubHeading>
        <PlusImage src={subURL} alt="sub-logo"/>
</Box>
    </Components>
    <Search/>
    <CustomButtonWrapper>
        <CustomButtons/>
    </CustomButtonWrapper>
   </Toolbar>
    </StyledHeader>
    
</>
    )
 }
 export default Header