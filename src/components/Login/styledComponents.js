import styled,{keyframes} from "styled-components";


const Subamimate =keyframes`
 from {
    opacity: 0;
    transform: translateY(-100px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const LoginContainer =styled.div`
display:flex;
flex-direction:row;
justify-content:space-between;
align-items:center;
background-image:url("https://res.cloudinary.com/oqa4fc2d/image/upload/v1796039956/Modern_Glass_Office_Skyline_with_Blue_Sky.png");
background-size:cover;
height:100vh;
`

export const SubContainer =styled.div`
text-align:center;
padding:10px;
box-shadow:0px 0px 5px 5px gray;
border-radius:10px;

background:white;
animation:${Subamimate} 0.5s ease-in-out;
background-size:cover;
margin:30px;
`

export const FormContainer =styled.form`
display:flex;
flex-direction:column;
align-items:flex-start;


`

export const Input =styled.input`
width:370px;
height:29px;
border-radius:7px;
border:1px solid black;
padding:7px;
margin:10px;
font-size:15px;
`

export const Label =styled.label`
font-size:15px;
font-weight:500;
padding-bottom:10px;
padding-top:10px;
color:black;
`

export const LoginButton=styled.button`
width:380px;
height:35px;
margin:10px;
background-color:darkblue;
color:white;
font-size:15px;
border:none;
border-radius:7px;
cursor:pointer;
outline:none;
margin-top:20px;
`

export const RegisterText =styled.p`
color:black;

`

export const Head =styled.h1`
color:darkblue; 
padding-top:0px;
margin-top:0px;
`

export const Err =styled.p`
color:white;
font-weight:bold;
background-color:red;
`
export const Success =styled.p`
color:white;
font-weight:bold;

background-color:green;
`



export const Container =styled.div`
display:flex;
flex-direction:column;
align-items:flex-start;
justify-content:space-evenly;
background-color:light-yellow;
border-top-left-radius:100px;
border-top-right-radius:100px;
border-bottom-right-radius:100px;
padding:10px;
color:black;
margin:30px;
background:transparent;

`

export const LogoContainer =styled.div`
display:flex;
flex-direction:column;

`

export const Logo =styled.div`
display:flex;
align-items:center;
justify-content:space-evenly;
color:black;
text-shadow:0px 3px 3px 3px black;
`

export const Top =styled.p`
font-weight:bold;
text-align:center;
color:white;

`
export const Container2 =styled.div`
display:flex;
flex-direction:column;
`

export const Icons =styled.div`
display:flex;
align-items:center;
`

export const Text =styled.p`
font-weight:600;
font-size:14px;
padding-left:20px;
color:black;
text-shadow:0px 3px 10px 10px black;
font-weight:bold;
`
export const TopHead =styled.p`
color:black;

font-weight:bold;
`

export const Foot =styled.p`
border-left:3px solid green;
font-weight:bold;
padding:10px;
`