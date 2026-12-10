// Beads With Love Palnadu - storefront behaviour
// WhatsApp number is configured for this business. Use digits only, including country code.
const WHATSAPP_NUMBER = "919032302088";
const CATEGORIES = ["All","Name bracelets","Heart bracelets","Friendship bracelets","Customised jewellery"];
let activeCategory = "All";
let cart = [];
const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function renderCategories() {
  $("categoryTabs").innerHTML = CATEGORIES.map(cat =>
    `<button class="category-tab ${activeCategory===cat?"active":""}" data-category="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`
  ).join("");
  $("categoryTabs").querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category; renderCategories(); renderProducts();
  }));
}
function renderProducts() {
  const query = $("productSearch").value.trim().toLowerCase();
  let items = PRODUCTS.filter(p => (activeCategory==="All" || p.category===activeCategory) &&
    (p.name+" "+p.description+" "+p.category).toLowerCase().includes(query));
  const sort = $("sortProducts").value;
  if(sort==="low") items.sort((a,b)=>a.price-b.price);
  if(sort==="high") items.sort((a,b)=>b.price-a.price);
  $("productGrid").innerHTML = items.length ? items.map(p => {
    const visual = p.image
      ? `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy">`
      : `<div class="product-placeholder" style="--product-bg:${p.bg};--bead-color:${p.bead};--bead-second:${p.second}"><div class="bracelet-art" style="--bead-color:${p.bead};--bead-second:${p.second}"></div></div>`;
    return `<article class="product-card">
      <div class="product-visual" style="--product-bg:${p.bg}">${visual}<span class="product-badge">${escapeHTML(p.badge)}</span></div>
      <div class="product-info"><span class="product-category">${escapeHTML(p.category)}</span>
      <h3>${escapeHTML(p.name)}</h3><p class="product-description">${escapeHTML(p.description)}</p>
      <div class="product-foot"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">Add to bag +</button></div></div>
    </article>`;
  }).join("") : `<p class="empty-cart">No products found. Try another search ♡</p>`;
  $("productGrid").querySelectorAll("[data-add]").forEach(btn => btn.addEventListener("click", () => addToCart(btn.dataset.add)));
}
function addToCart(id) {
  const product = PRODUCTS.find(p=>p.id===id);
  if(!product) return;
  const line = cart.find(p=>p.id===id);
  if(line) line.qty++; else cart.push({...product,qty:1});
  renderCart(); showToast(`${product.name} added to your bag ♡`);
}
function changeQuantity(id,delta) {
  const line = cart.find(p=>p.id===id);
  if(!line) return;
  line.qty += delta;
  if(line.qty<=0) cart=cart.filter(p=>p.id!==id);
  renderCart();
}
function renderCart() {
  const count=cart.reduce((s,p)=>s+p.qty,0);
  const total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  $("cartCount").textContent=count; $("drawerCount").textContent=`(${count})`;
  $("cartSubtotal").textContent=money(total);
  $("cartLines").innerHTML=cart.length ? cart.map(p=>`
    <div class="cart-line"><div><strong>${escapeHTML(p.name)}</strong><small>${money(p.price)} each</small>
    <div class="line-actions"><button aria-label="Decrease quantity" data-minus="${p.id}">−</button><span>${p.qty}</span><button aria-label="Increase quantity" data-plus="${p.id}">+</button></div></div>
    <span class="line-total">${money(p.price*p.qty)}</span></div>`).join("") :
    `<div class="empty-cart">Your bag is waiting for a little love ♡<br><small>Add a favourite from the collection.</small></div>`;
  $("cartLines").querySelectorAll("[data-minus]").forEach(b=>b.addEventListener("click",()=>changeQuantity(b.dataset.minus,-1)));
  $("cartLines").querySelectorAll("[data-plus]").forEach(b=>b.addEventListener("click",()=>changeQuantity(b.dataset.plus,1)));
}
function openCart() {
  $("cartDrawer").classList.add("open"); $("drawerBackdrop").classList.add("open");
  $("cartDrawer").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
}
function closeCart() {
  $("cartDrawer").classList.remove("open"); $("drawerBackdrop").classList.remove("open");
  $("cartDrawer").setAttribute("aria-hidden","true"); document.body.style.overflow="";
}
function sendWhatsApp(message) {
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url,"_blank","noopener,noreferrer");
}
function showToast(message) {
  $("toast").textContent=message; $("toast").classList.add("show");
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>$("toast").classList.remove("show"),2200);
}
$("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length){showToast("Your bag is empty. Add a product first.");return;}
  const name=$("buyerName").value.trim(), phone=$("buyerPhone").value.trim(), address=$("buyerAddress").value.trim();
  if(!name||!phone||!address){showToast("Please complete your delivery details.");return;}
  const subtotal=cart.reduce((s,p)=>s+p.price*p.qty,0);
  let msg=`Hello Beads With Love Palnadu! I'd like to place an order.\n\nCUSTOMER DETAILS\nName: ${name}\nMobile: ${phone}\nAddress: ${address}\n\nORDER\n`;
  cart.forEach(p=>{msg+=`${p.name} x ${p.qty} — ${money(p.price*p.qty)}\n`;});
  msg+=`\nSubtotal: ${money(subtotal)}\nPreferred payment: ${$("paymentChoice").value}\nOrder notes: ${$("orderNotes").value.trim()||"None"}\n\nPlease confirm stock, final total, delivery charges and payment instructions.`;
  sendWhatsApp(msg);
});
$("customForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("customName").value.trim();
  if(!name)return;
  const msg=`Hello Beads With Love Palnadu! I'd like to request a customised design.\n\nName / word: ${name}\nColour preference: ${$("customColours").value}\nDesign: ${$("customStyle").value}\nAdditional details: ${$("customNotes").value.trim()||"None"}\n\nPlease let me know the price and availability.`;
  sendWhatsApp(msg);
});
$("openCart").addEventListener("click",openCart);
$("closeCart").addEventListener("click",closeCart);
$("drawerBackdrop").addEventListener("click",closeCart);
$("productSearch").addEventListener("input",renderProducts);
$("sortProducts").addEventListener("change",renderProducts);
$("menuToggle").addEventListener("click",()=>{
  const open=$("mainNav").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded",String(open));
});
$("mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  $("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");
}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
$("currentYear").textContent=new Date().getFullYear();
renderCategories();renderProducts();renderCart();
