/**
 * Marks iPhones (not iPad, Android or desktop) with html[data-iphone] so the glass button styles in
 * globals.css apply there only. Also lets :active fire on touch in Safari, and starts the ripple from
 * the point the finger landed.
 *
 * Android phones get html[data-android] instead, for the simpler Material-style layout, plus a tap ripple
 * drawn in a fixed overlay over the button (so React's DOM is never touched).
 */
const script = `(function(){var ua=navigator.userAgent;
if(/Android/.test(ua)&&/Mobile/.test(ua)){document.documentElement.setAttribute("data-android","1");
document.addEventListener("pointerdown",function(e){var b=e.target&&e.target.closest&&e.target.closest("button,a");if(!b||b.disabled||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var r=b.getBoundingClientRect();if(r.width>window.innerWidth*.98&&r.height>200)return;var w=document.createElement("span"),d=Math.max(r.width,r.height)*2.2,c=document.createElement("i");
w.className="md-ripple";w.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;border-radius:"+getComputedStyle(b).borderRadius;
c.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px;color:"+getComputedStyle(b).color;
w.appendChild(c);document.body.appendChild(w);setTimeout(function(){w.remove()},600)},{passive:true});return}
if(!/iPhone|iPod/.test(ua))return;
document.documentElement.setAttribute("data-iphone","1");
document.addEventListener("touchstart",function(){},{passive:true});
document.addEventListener("pointerdown",function(e){var b=e.target&&e.target.closest&&e.target.closest("button,a");if(!b||b.disabled)return;
var r=b.getBoundingClientRect();b.style.setProperty("--gx",(e.clientX-r.left)+"px");b.style.setProperty("--gy",(e.clientY-r.top)+"px");
b.classList.remove("ios-tap");void b.offsetWidth;b.classList.add("ios-tap");
setTimeout(function(){b.classList.remove("ios-tap");},750);},{passive:true});
})();`;

export function IosGlass() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
