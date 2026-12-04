import styled from "styled-components"


export const RegisterContainer =styled.div`
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
background-image:url("https://images.openai.com/static-rsc-4/U904fWHv-zweCAHx9Vg5K6EdI32HLgewhWbE3_5v1zwXG5yC009SxomM7EM3N5F8bBt3zI_QesSxwnSpNuUQzINgiYtEE7f4NnsxR5aHv8_dwhLPFfsUU5R2rsIbwDyFcD18_-XUfRxlaqyePctxYCIeLEXl84Yn2-TJ0AOjLzxV5zqtWjO1CKuJxlGVnb0S?purpose=fullsize");
height:100vh;
width:100vw;

`

export const RegisterHead =styled.h1`
color:black;
`


export const Form =styled.form`
display:flex;
flex-direction:column;
border-radius:10px;
padding:20px;
width:450px;
box-shadow:0px 0px 5px 5px white;
background:transparent;
background-size:cover;
`

export const InputEl= styled.input`
width:420px;
height:30px;
padding:7px;
border-radius:10px;
font-size:15px;
border:2px solid black;

color:black;
`

export const LabelEl =styled.label`
font-weight:bold;
padding-top:10px;
padding-bottom:10px;
color:black;
font-size:14px;
`

export const RegisterButton =styled.button`
width:430px;
height:40px;
border-radius:10px;
color:white;
margin-top:20px;
border:none;
box-shadow:0px 0px 3px 3px white;
font-size:16px;
font-weight:bold;
background:transparent;
color:black;
`