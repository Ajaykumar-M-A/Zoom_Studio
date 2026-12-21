import styled from 'styled-components'
import { theme as t } from './Global'

export const StoryWrap=styled.div`
  .split{display:grid;grid-template-columns:1fr 1.1fr;gap:8vw;align-items:center;background:${t.cream}}
  .split>div:only-child{grid-column:1/-1;max-width:760px}
  .split img{max-height:640px;object-fit:cover;object-position:center 30%;width:100%}
  p:not(.kicker){margin:24px 0;color:#645e57;white-space:pre-line}
  em{font:italic 500 36px ${t.serif};color:${t.bronze}}
  .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));margin-top:52px;gap:18px}
  article{padding:32px 26px;border:1px solid #e6ded0;display:flex;flex-direction:column;transition:.35s}
  article:hover{transform:translateY(-6px);border-color:${t.gold}}
  article small{color:${t.bronze};margin-bottom:45px;letter-spacing:.18em}
  article a{margin-top:auto;border-top:1px solid #e6ded0;padding-top:20px;display:flex;
    align-items:center;justify-content:space-between;font-weight:600;font-size:14px}
  a:hover{color:${t.bronze}}
  .reviews{text-align:center;background:${t.cream}}
  .reviews .kicker{justify-content:center}
  .reviews .kicker:before{display:none}
  blockquote{margin:35px auto;max-width:900px;font-size:clamp(34px,4vw,56px);animation:quote 1s}
  @keyframes quote{from{opacity:0}}
  .reviews button{width:36px;height:40px;vertical-align:middle}
  .reviews button:empty:before{content:'';display:block;margin:auto;background:#ccbea7;width:24px;height:2px}
  .reviews button[aria-pressed=true]:before{background:${t.bronze}}
  .contact{align-items:start;background:white}
  .contact a:not(.cta){display:block;width:fit-content;margin-bottom:14px}
  form{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .wide{grid-column:1/-1}
  footer{padding:35px 7%;border-top:1px solid #e6ded0;display:flex;gap:20px;align-items:center;
    flex-wrap:wrap;font-size:13px}
  footer span{margin-right:auto}
  footer a:last-child{margin-left:12px}
  @media(max-width:760px){.split,form{grid-template-columns:1fr}footer{gap:12px}}
`
