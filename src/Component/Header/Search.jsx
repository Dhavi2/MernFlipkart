import React from 'react'
import {InputBase,Box} from '@mui/material';
import { styled } from "@mui/material/styles";
import SearchIcon from '@mui/icons-material/Search';
const SearchContainer = styled(Box)`
background:#fff;
width:80%;
border-radius:2px;
margin-left;
display:flex;
`;
const InputSearchBase = styled(InputBase)`
padding-left:20px;
width:100%;
font-size:unset
`
const SearchIconWrapper = styled(Box)`
    color:blue;
    padding:5px;
    `
const Search=()=>{
return(
<SearchContainer>
 <InputSearchBase
 placeholder='Search for product,brand and more '
 /> 
    <SearchIconWrapper>
        <SearchIcon/>
    </SearchIconWrapper>

</SearchContainer>
)
}
export default Search