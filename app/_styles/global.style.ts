import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
 * {
    font-family: "IRANSansXFaNum";
}

/* ================== Overrode CSS ================== */


/* auto fill */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
    -webkit-background-clip: text !important;
    /* -webkit-box-shadow: 0 0 0 30px ${(props) => props.theme.colors.base.white}; */
    transition: bacground-color 5000s ease-in-out 0s;
}

`;
