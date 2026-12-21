import styled from 'styled-components'
import { theme as t } from './Global'

export const Bar=styled.header<{$solid:boolean}>`
  position:fixed;top:0;left:0;width:100%;z-index:10;display:flex;align-items:center;
  justify-content:space-between;padding:0 5.8%;transition:background .4s,height .4s,color .4s;
  height:${p=>p.$solid?'76px':'108px'};
  color:${p=>p.$solid?t.ink:'white'};
  background:${p=>p.$solid?'rgba(255,255,255,.98)':'transparent'};
  box-shadow:${p=>p.$solid?'0 1px 0 #0001':'none'};
  .logo{display:flex;animation:enterLogo .9s ease both}
  @keyframes enterLogo{from{opacity:0;transform:translateY(-12px)}}
  nav{display:flex;position:absolute;inset:0;margin:auto;width:fit-content;height:fit-content;gap:clamp(26px,3.2vw,62px)}
  nav a,.book{font-weight:550;font-size:13px;letter-spacing:.04em;position:relative}
  nav a{padding:8px 0}
  nav a:after{content:'';position:absolute;bottom:0;left:0;width:100%;height:1px;background:${t.gold};
    transform:scaleX(0);transform-origin:left;transition:.3s}
  nav a:hover:after,nav a[aria-current]:after{transform:scaleX(1)}
  .book{display:flex;align-items:center;gap:19px;border:1px solid ${t.gold};padding:12px 21px}
  .book:hover{background:${t.gold};color:${t.ink}}
  .menu{display:none}
  @media(max-width:840px){
    height:76px;gap:20px;
    .menu{display:block}
    .logo svg{width:49px}
    .book{margin-left:auto;padding:9px 13px;gap:12px;font-size:12px}
    nav{display:none}
    nav.open{display:grid;top:76px;bottom:auto;background:white;width:100%;padding:20px 6% 36px;
      gap:12px;justify-items:start;box-shadow:0 18px 26px #0001}
  }
`
