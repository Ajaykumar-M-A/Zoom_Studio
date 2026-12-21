import styled from 'styled-components'
import { theme as t } from '../styles/Global'

export const Panel=styled.main`
  min-height:100vh;background:${t.cream};padding:36px max(5%,(100vw - 1200px)/2);
  h1{font-size:clamp(38px,5vw,58px);letter-spacing:-.04em}
  h2{font-size:38px}
  h3{font-size:28px}
  header,.row,nav,.actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
  header{justify-content:space-between}
  nav{margin:28px 0 16px;gap:8px}
  button:not(.cta),.button,header a{display:inline-flex;align-items:center;justify-content:center;
    padding:9px 14px;min-height:42px;background:white;border:1px solid #ded7c9;font-weight:600;
    font-size:13px;cursor:pointer}
  button:not(.cta):hover,button[aria-pressed=true]:not(.cta),.button:hover,header a:hover{
    background:${t.ink};color:white}
  button.danger{color:#99331d}
  .card,fieldset{display:grid;gap:18px;border:1px solid #e8e1d5;background:white;padding:clamp(16px,3vw,32px);
    margin:15px 0;min-width:0}
  .login{max-width:460px;margin:10vh auto;gap:26px}
  .login .kicker{margin:0}
  .columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:16px}
  .stat{font:500 54px ${t.serif};color:${t.bronze}}
  .row>input,.row>.grow,.row>label{flex:1;min-width:min(180px,100%)}
  .row img{height:76px;width:62px;object-fit:cover}
  .row strong,p{overflow-wrap:anywhere;white-space:pre-line}
  summary{cursor:pointer;font-size:15px}
  summary img{vertical-align:middle;display:inline-block;margin:0 12px}
  .row details{flex:1 1 270px;min-width:0}
  .check{display:flex;align-items:center;gap:8px;cursor:pointer}
  .drop{border:1px dashed ${t.bronze};padding:42px 6%;text-align:center;cursor:pointer;background:${t.cream}}
  .drop input{max-width:380px;margin:auto}
  .save{position:sticky;bottom:12px;justify-self:start}
  [role=status]:not(:empty){position:sticky;top:10px;z-index:4;padding:12px 18px;font-size:14px;
    background:#ede1c7;color:${t.ink};box-shadow:0 6px 12px #0001}
  progress{accent-color:${t.bronze};width:100%}
  legend{font:500 30px ${t.serif}}
  small{color:#6b6257}
  @media(max-width:600px){nav{gap:4px}nav button:not(.cta){padding:6px 9px}.card{padding:14px}}
`
