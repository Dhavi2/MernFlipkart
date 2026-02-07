import React from 'react';
import { useContext } from 'react';
import { useState } from "react";
import Dialog from '@mui/material/Dialog';
import {authentcateSignup,authentcateLogin} from '../service/api';
import { DataContext} from '../context/DataProvider';
import { Box,TextField,Typography,Button,styled, DialogContent } from '@mui/material';
const Component = styled(DialogContent)`
height:70vh ;
width:90vh;
padding: 0;
    padding-top: 0;
`

 const Image = styled(Box)`
 background:#2874f0 url(https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png)center 85% no-repeat;
 height:100%
 width:22%
 padding:45px 35px;
 & > p, & > h5 {
  color:#FFFFFF
 }
 `
 const Wrapper = styled(Box)`
 display:flex;
 flex-direction:column;
 padding:25px 35px;
 flex:1;
 & > div, & > button, & > p {
 margin-top:20px;
 }
 `
 const LoginButton = styled(Button)`
 text-transform:none;
 background:#f86418;
 color:#fff;
 height:48px;
 border-radius:2px;
 `
const RequestOTP = styled(Button)`
text-transform:none;
background:#fff;
color:#2874f0;
height:40px;
border-radius:2px;
box-shadow:0 2px 4px 0  rgb(0 0 0/ 20%)
`
const Text = styled(Typography)`
font-size:12px;
color:#878787;
`;
const CreateAccount = styled(Typography)`
font-size:14px;
text-align:center;
color:#2874f0;
font-weight:600;
cursor:pointer;
`
const Error = styled(Typography)`
font-size:10px;
color:#ff6161;
line-height:0;
margin-top:10pxp;
font-weight:600;
`
const accountInitialValues = {
    login :{
        view:"login",
        heading:"Login",
        subHeading:"Get access to your Order, wishlist and Recommendations"
    },
    signup:{
        view:"signup",
        heading:"Locks like you're now here",
        subHeading:"Sign with your mobile number"
    }
}
const signIntitialValues = {
    firstname:"",
    lastname:"",
    username:"",
    email:"",
    password:"",
    phone:""
}
const LoginInitialvalues = {
    username:"",
    password:""
}
    

const LoginDialog = ({open,setOpen}) => {
    const[account,toggleAccount] = useState(accountInitialValues.login)
    const[signup,setSignup] = useState(signIntitialValues.signup);
    const[login,setLogin] = useState(LoginInitialvalues)
    const[error,setError] = useState(false);
    const {setAccount} = useContext(DataContext)
    /*login*/
    const handleClose = () => {
        setOpen(false);
        toggleAccount(accountInitialValues.login)
        console.log("Login RUn");
        setError(false);
    }
const toggleSignup = () => {
    toggleAccount(accountInitialValues.signup);
    console.log("Signup RUn")
}
const onInputChange=(e)=>{
console.log(e.target.value)
setSignup({...signup,[e.target.name]:e.target.value})
}
const signUpUser = async() => {
let response = await authentcateSignup(signup);
if(!response) return;
handleClose();
setAccount(signup.firstname);
}
const onValueChange = (e) => {
    setLogin({...login,[e.target.name]:e.target.value})
}
const loginUser = async() => {
 let response =  await authentcateLogin(login);
 console.log(response);
 console.log("lOGIN rUNNING");
 if(response.status === 200){
    handleClose();
    setAccount(response.data.data.firstname)
 }else{
     setError(true  )
 }
}
    return(  
        <>
        <Dialog open={open} onClose={handleClose}>  
            <Component>
                <Box style={{display:"flex",height:"100%"}}> 
                <Image>
                   <Typography variant='h5'>{account.heading}</Typography>
                 <Typography style={{marginTop: 20}}>{account.subHeading}</Typography>
                </Image>
                { 
                account.view === 'login' ? ( 
                      <Wrapper>
                    <TextField variant='standard' onChange={(e) => onValueChange(e)} name="username" label="Enter Email/Model number"/>
                     <TextField variant='standard'onChange={(e) => onValueChange(e)} name="password" label="Password"/>
                     <Typography>By continuing, you agree to Flipkart's Terms of Use and Privacy Policy.</Typography>
                     <LoginButton onClick={()=>loginUser()}>Login</LoginButton>
                     <Typography style={{alignItems:"center"}}>OR</Typography>
                      <Button>Request OTP</Button>
                      <CreateAccount onClick={()=> toggleSignup()}>New to Flipkart? Create an account</CreateAccount>
                </Wrapper>
                ):( 
                  <Wrapper>
                    <TextField variant='standard'  onChange={(e)=> onInputChange(e)} name="firstname" label="Enter FirstName"/>
                     { error &&<Error>Please Enter valid or password  </Error>  } 
                     <TextField variant='standard' onChange={(e)=> onInputChange(e)} name="lastname" label="Enter LastName"/>
                    <TextField variant='standard'  onChange={(e)=> onInputChange(e)} name="username" label="Enter Username"/>
                     <TextField variant='standard' onChange={(e)=> onInputChange(e)} name="email" label="Enter Email"/>
                     <TextField variant='standard' onChange={(e)=> onInputChange(e)} name="password" label="Enter Password"/>
                     <TextField variant='standard' onChange={(e)=> onInputChange(e)} name="phone" label="Enter Phone"/>
                      <LoginButton onClick={()=> signUpUser()}>Continue</LoginButton>
                      <CreateAccount>New to Flipkart? Create an account</CreateAccount>
                </Wrapper>
                )
                }  


                 </Box>
            </Component>
        </Dialog>
        </>
    )
}
export default LoginDialog