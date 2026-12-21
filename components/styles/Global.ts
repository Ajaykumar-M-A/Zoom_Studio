import { createGlobalStyle } from 'styled-components'

export const theme = {
  paper:'#fff', cream:'#f8f6f1', ink:'#26221e', gold:'#dabc86', bronze:'#86652f',
  serif:'"Cormorant Garamond", Georgia, serif', sans:'"Manrope Variable", Arial, sans-serif'
}
export const Global = createGlobalStyle`
  *{box-sizing:border-box}
  html{scroll-behavior:smooth;scroll-padding-top:74px}
  body{margin:0;background:${theme.paper};color:${theme.ink};font:400 16px/1.7 ${theme.sans}}
  a,button{color:inherit;text-decoration:none;transition:.3s;touch-action:manipulation}
  button{cursor:pointer;background:none;border:none;padding:0;font:inherit}
  button:disabled{cursor:wait;opacity:.55}
  h1,h2,h3,blockquote,p,figure{margin:0}
  h1,h2,h3,blockquote{font:500 1em/1.06 ${theme.serif}}
  h2{font-size:clamp(46px,5vw,82px);letter-spacing:-.035em}
  h3{font-size:34px}
  img{display:block;max-width:100%;height:auto;user-select:none}
  svg{vertical-align:middle}
  :focus-visible{outline:3px solid #b38b49;outline-offset:4px}
  ::selection{background:#e3cdab;color:#251e17}
  .kicker{display:flex;align-items:center;gap:16px;font:650 11px/1.6 ${theme.sans};
    text-transform:uppercase;color:${theme.bronze};letter-spacing:.26em;margin-bottom:20px}
  .kicker:before{content:'';width:44px;height:1px;background:currentColor}
  .cta{display:inline-flex;align-items:center;justify-content:center;gap:28px;padding:17px 29px;
    background:${theme.ink};color:white;font-size:12px;letter-spacing:.08em;font-weight:600}
  .cta svg{transition:transform .35s}
  .cta:hover{background:${theme.bronze};color:white}
  .cta:hover svg{transform:translateX(5px)}
  label{display:grid;gap:6px;font-size:13px;font-weight:600;align-content:start}
  input,textarea,select{min-width:0;width:100%;padding:12px;border:1px solid #d7d2c9;
    background:white;color:inherit;border-radius:0;font:400 16px/1.45 ${theme.sans}}
  input[type=checkbox]{width:auto;accent-color:${theme.bronze}}
  textarea{min-height:110px;resize:vertical}
  .block{padding:clamp(74px,8vw,150px) 7%}
  .trap{position:absolute;left:-10000px}
  @media(prefers-reduced-motion:reduce){
    nav a:not([aria-current]):after{display:none}
    *,*:before,*:after{scroll-behavior:auto!important;transition:none!important;
      animation:none!important;transform:none!important}
  }
`
