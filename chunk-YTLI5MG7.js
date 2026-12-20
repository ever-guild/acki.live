import{Ca as u,La as h,O as n,Pc as b,Z as d,ja as m,na as f,nc as y}from"./chunk-IWZKUSOP.js";var P=(()=>{class i{constructor(){this.appRippleDisabled=y(!1),this.el=n(m),this.destroyRef=n(d),this.platformId=n(f),u(()=>{if(!b(this.platformId))return;let e=this.el.nativeElement;e.setAttribute("data-ripple-host","");let r=getComputedStyle(e),p=Number.parseFloat(r.getPropertyValue("--duration-moderate")),a=r.getPropertyValue("--ease-expressive").trim(),l=c=>{if(this.appRippleDisabled())return;let o=e.getBoundingClientRect(),g=c.clientX-o.left,v=c.clientY-o.top,s=Math.max(o.width,o.height)*2,t=document.createElement("span");if(t.style.cssText=`
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          width: ${s}px;
          height: ${s}px;
          left: ${g-s/2}px;
          top: ${v-s/2}px;
          background: rgba(var(--primary-color-rgb), 0.2);
          z-index: 100;
        `,e.appendChild(t),!Number.isFinite(p)||!a){t.remove();return}let D=t.animate([{transform:"scale(0)",opacity:"1"},{transform:"scale(1)",opacity:"0"}],{duration:p,easing:a,fill:"forwards"});D.onfinish=()=>t.remove()};e.addEventListener("pointerdown",l,{passive:!0}),this.destroyRef.onDestroy(()=>{e.removeEventListener("pointerdown",l)})})}static{this.\u0275fac=function(r){return new(r||i)}}static{this.\u0275dir=h({type:i,selectors:[["","appRipple",""]],inputs:{appRippleDisabled:[1,"appRippleDisabled"]}})}}return i})();export{P as a};
