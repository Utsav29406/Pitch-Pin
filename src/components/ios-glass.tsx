/**
 * Marks iPhones (not iPad, Android or desktop) with html[data-iphone] so the glass button styles in
 * globals.css apply there only. Also lets :active fire on touch in Safari, and starts the ripple from
 * the point the finger landed.
 */
const script = `(function(){if(!/iPhone|iPod/.test(navigator.userAgent))return;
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
