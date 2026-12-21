import styled from 'styled-components'
import { theme as t } from './Global'

export const Wall=styled.section`
  text-align:center;
  .heading,.filters{display:flex;align-items:end;gap:24px;flex-wrap:wrap}
  .heading{justify-content:space-between;text-align:left;margin-bottom:36px}
  .filters{gap:8px 25px}
  .filters button{font-size:14px;padding:8px 0;border-bottom:1px solid transparent}
  .filters button:hover,.filters [aria-pressed=true]{color:${t.bronze};border-color:${t.gold}}
  .masonry{columns:3;column-gap:20px;transition:opacity .3s}
  .masonry[aria-busy=true]{opacity:.45}
  .photo{display:block;width:100%;overflow:hidden;position:relative;break-inside:avoid;
    margin-bottom:20px;background:${t.cream};animation:rise .65s ease both}
  @keyframes rise{from{opacity:0;transform:translateY(14px)}}
  img{width:100%;transition:transform .9s,filter .6s}
  .photo img:not(.ready){filter:blur(6px)}
  .photo span{position:absolute;inset:auto 0 0;padding:60px 6% 6%;background:linear-gradient(transparent,#000a);
    color:white;font:500 30px/1.1 ${t.serif};opacity:0;text-align:left;transition:opacity .4s}
  .photo small{display:block;text-transform:uppercase;font:500 10px ${t.sans};letter-spacing:.2em;margin-top:8px}
  .photo:is(:hover,:focus-visible) span{opacity:1}
  .photo:is(:hover,:focus-visible) img{transform:scale(1.045)}
  .cta,.skeleton{margin-top:32px}
  .skeleton{display:flex;gap:20px;animation:shine .9s alternate infinite}
  .skeleton i{width:100%;height:250px;background:#eeeae2}
  @keyframes shine{to{opacity:.42}}
  dialog[open]{display:grid;grid-template-columns:auto 1fr auto;align-items:center;width:100vw;
    max-width:none;height:100dvh;max-height:none;padding:2vw;border:none;background:#110f0e;color:white}
  dialog img{width:auto;max-height:82dvh;margin:auto}
  dialog button{width:46px;height:46px}
  dialog button:hover{color:${t.gold}}
  dialog button:first-child{position:absolute;right:2vw;top:1vh}
  figcaption{margin-top:16px;font-size:14px;overflow-wrap:anywhere}
  @media(max-width:760px){
    .masonry{columns:2;column-gap:10px}
    .photo{margin-bottom:10px}
    .filters{gap:6px 16px}
    .filters button{font-size:12px}
    .photo span{font-size:20px}
    dialog[open]{display:flex;justify-content:center}
    dialog button{position:absolute;bottom:1%;right:12%}
    dialog button:nth-child(2){left:12%}
    dialog img{max-height:72dvh}
  }
`
