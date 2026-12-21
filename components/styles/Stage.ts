import styled from 'styled-components'
import { theme as t } from './Global'

export const Stage = styled.section`
  min-height:max(660px,100svh);display:flex;align-items:center;position:relative;isolation:isolate;
  padding:120px 8.2% 105px;overflow:hidden;color:white;background:#191512;
  .scene,.slide,.scene:after{position:absolute;inset:0}
  .scene{z-index:-1}
  .slide{opacity:0;transition:opacity 1s;background:#191512}
  .slide.show{opacity:1}
  img{height:100%;width:100%;object-fit:cover;object-position:50% 44%;transition:transform 9s}
  .portrait img{width:65%;margin-left:auto;object-position:50% 18%;
    mask-image:linear-gradient(90deg,transparent,#000 32%)}
  .show img{animation:drift 12s ease-out both}
  @keyframes drift{from{transform:scale(1)}to{transform:scale(1.045)}}
  .scene:after{content:'';background:linear-gradient(90deg,#130f0bc2,rgba(24,18,14,.52) 34%,transparent 68%),
    linear-gradient(180deg,#0c080675,transparent 27%,transparent 63%,#100c0988)}
  .intro{animation:arrive 1.1s .12s both}
  @keyframes arrive{from{opacity:0;transform:translateY(15px)}}
  .kicker{color:${t.gold};font-size:clamp(10px,.85vw,14px);letter-spacing:.32em;margin-bottom:22px}
  .kicker:before{width:57px}
  h1{font-size:clamp(78px,9.25vw,175px);letter-spacing:-.052em;line-height:.98;font-weight:400;
    margin-left:-.043em;text-wrap:balance}
  h1 em{font-weight:500;letter-spacing:-.055em}
  .tagline{margin:22px 0 39px;font-size:clamp(16px,1.37vw,26px);letter-spacing:.035em;color:#f6f2ed}
  .cta{background:${t.gold};color:#201a13;padding:17px 30px;font-size:13px;letter-spacing:.045em;gap:32px}
  .cta:hover{background:white}
  .controls,.scroll,.pager,.pager>div,button{display:flex;align-items:center}
  .controls{position:absolute;left:8.2%;right:5.8%;bottom:5.8%;justify-content:space-between}
  .scroll{font-size:10px;letter-spacing:.24em;text-transform:uppercase;gap:13px}
  .scroll svg,.scroll:hover{color:${t.gold}}
  .pager{gap:12px}
  .pager>div{font-size:14px;gap:16px;letter-spacing:.12em;margin-right:19px}
  .pager span{width:94px;background:#fff6;height:1px}
  .pager i{display:block;background:${t.gold};height:2px;transition:width .6s}
  small{color:#fff;font-size:12px}
  button{border-radius:50%;border:1px solid #fffa;width:48px;height:48px;justify-content:center}
  button svg{width:21px;stroke-width:1.3}
  button:hover{background:white;color:${t.ink}}
  @media(max-width:760px){
    min-height:max(660px,100svh);padding:120px 6% 128px;align-items:end;
    .portrait img{width:100%;mask-image:none;object-position:50% 20%}
    .scene:after{background:linear-gradient(180deg,#0006,transparent 28%,#100b0855 45%,#120e0ade 83%,#120e0aed)}
    h1{font-size:clamp(54px,16vw,99px)}
    .kicker{margin-bottom:14px;font-size:9px}
    .tagline{margin:14px 0 25px;font-size:clamp(14px,3.6vw,18px);letter-spacing:.01em}
    .cta{padding:14px 22px}
    .controls{bottom:4%;left:6%}
    .scroll{font-size:0;gap:0}
    .pager span{width:65px}
    .pager>div{margin-right:8px;gap:10px}
    button{width:42px;height:42px}
  }
`
