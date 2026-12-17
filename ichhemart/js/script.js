const $ = s => document.querySelector(s);
const cats = ["Jewellery", "Pods", "Accessories"];

function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("show"), 1600) }

/* header icons */
$("#cartBtn").onclick = () => toast("Your cart is empty");
$("#wishBtn").onclick = () => toast("Your wishlist is empty");

/* side menu */
const dl = $("#dl");
function drawTab(t) {
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === t));
  dl.innerHTML = t === "c"
    ? cats.map(c => `<a class="dlink">${c}<span>›</span></a>`).join("")
    : `<a class="dlink" href="#shop">Home<span>›</span></a><a class="dlink" href="#shop">Shop<span>›</span></a><a href="https://wa.me/8801000000000" target="_blank" rel="noopener">Contact<span>›</span></a>`;
}
function openDrawer() { $("#drawer").classList.add("open"); $("#shade").classList.add("show"); $("#shade").style.zIndex = 45 }
function closeDrawer() { $("#drawer").classList.remove("open"); if (!$("#popup").classList.contains("show")) $("#shade").classList.remove("show") }
$("#menuBtn").onclick = openDrawer; $("#dx").onclick = closeDrawer; $("#shade").onclick = closeDrawer;
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => drawTab(b.dataset.tab));
dl.addEventListener("click", e => { if (e.target.closest(".dlink")) closeDrawer() });

/* popup ad: shows on open, auto-closes after 3 seconds, can be closed anytime */
let timer;
function closePopup() { clearTimeout(timer); $("#popup").classList.remove("show"); try { $("#bar").getAnimations().forEach(a => a.cancel()) } catch (_) { } }
function openPopup() {
  $("#popup").classList.add("show");
  try { $("#bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: 3000, easing: "linear", fill: "forwards" }) } catch (_) { }
  timer = setTimeout(closePopup, 3000);
  $("#px").focus();
}
$("#px").onclick = closePopup;
$("#pgo").onclick = closePopup;
$("#popup").addEventListener("click", e => { if (e.target.id === "popup") closePopup() });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closePopup(); closeDrawer() } });

drawTab("c");
window.addEventListener("load", openPopup);
