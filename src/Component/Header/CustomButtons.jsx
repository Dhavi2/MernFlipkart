import React from 'react';
import { useState,useContext } from 'react';
import Profile from './Profile';
import {Box,Button, Typography} from '@mui/material';
import { styled } from '@mui/material/styles';
import LoginDialog from '../../login/LoginDialog';
import { DataContext } from '../../context/DataProvider';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const Wrapper = styled(Box)`
 display:flex;
 align-item:center;
  margin:0 3% 0 auto;
  background:red;
  & > button & > p, & > div {
  margin-right:40px;
  font-size:14px;
  align-item:center;
  }
`
const Container = styled(Box)`
display:flex;

`
const LoginButton = styled(Button)`
color:#2874f0;
background:#FFFFFF;
text-transform:none;
padding:5px 40px;
border-radius:2px
box-shadow:none;
font-weight:600;
height:32px;
`
const CustomButton = () => {
  const [open,setOpen] = useState(false);
  const {account,setAccount} = useContext(DataContext);
  const openDialog = () => {
    setOpen(true);
  }
    return (
   <>  
  <Wrapper>
    {
      account ? <Profile account={account} setAccount={setAccount}/>:
      <LoginButton variant="contained" onClick={() => openDialog()}>Login</LoginButton>
     
    }
    <Typography styled={{marginTop:3,width:135}}>Become a Seller</Typography>
      <Typography styled={{marginTop:3,width:135}}>More</Typography>
   <Container>
       <ShoppingCartIcon/>
      <Typography>Cart</Typography>
   </Container>
   <LoginDialog open={open}  setOpen={setOpen}/>
  </Wrapper>
   </>
    )
}
export default CustomButton