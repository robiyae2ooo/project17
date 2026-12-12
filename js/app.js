const STORE_KEY="flame_products_v1", CART_KEY="flame_cart_v1";
const seedProducts=[
{id:1,name:"Classic Burger",category:"Burger",price:32000,description:"Mol go‘shti kotleti, pishloq va maxsus sous.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",label:"TOP"},
{id:2,name:"Cheese Burger",category:"Burger",price:36000,description:"Ikki karra pishloq va shirali kotlet.",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=80",label:"Mashhur"},
{id:3,name:"Chicken Burger",category:"Burger",price:29000,description:"Qarsildoq tovuq, salat va mayin sous.",image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80",label:""},
{id:4,name:"Hot-dog Classic",category:"Hot-dog",price:22000,description:"Sosiska, yangi sabzavot va maxsus sous.",image:"https://images.unsplash.com/photo-1612392062126-2f1b6e5f6f3b?auto=format&fit=crop&w=700&q=80",label:""},
{id:5,name:"Lavash Mix",category:"Lavash",price:30000,description:"Mol go‘shti, fri kartoshka va maxsus sous.",image:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=80",label:"TOP"},
{id:6,name:"Pishloqli Lavash",category:"Lavash",price:34000,description:"Eritilgan pishloq va mazali go‘shtli nachinka.",image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",label:""},
{id:7,name:"Pepperoni Pitsa",category:"Pitsa",price:69000,description:"Pepperoni, mozzarella va pomidor sousi.",image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",label:"TOP"},
{id:8,name:"Margarita Pitsa",category:"Pitsa",price:59000,description:"Pomidor, mozzarella va xushbo‘y rayhon.",image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80",label:""},
{id:9,name:"Tovuq set",category:"Taomlar",price:45000,description:"Qarsildoq tovuq bo‘laklari va fri.",image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80",label:""},
{id:10,name:"Fri kartoshka",category:"Taomlar",price:18000,description:"Oltinrang, qarsildoq kartoshka fri.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",label:""},
{id:11,name:"Shokoladli desert",category:"Shirinlik",price:26000,description:"Shokoladli krem va yumshoq biskvit.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",label:""},
{id:12,name:"Donut",category:"Shirinlik",price:15000,description:"Yumshoq xamir va shirin glazur.",image:"https://images.unsplash.com/photo-1551024506-0?auto=format&fit=crop&w=700&q=80",label:""},
{id:13,name:"Cola",category:"Ichimlik",price:10000,description:"Muzdek gazlangan ichimlik.",image:"https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=700&q=80",label:""},
{id:14,name:"Limonad",category:"Ichimlik",price:14000,description:"Yengil va tetiklantiruvchi limonad.",image:"https://images.unsplash.com/photo-1513558161293-c95da7f7?auto=format&fit=crop&w=700&q=80",label:""}
];
// Fallback if browser storage is empty. Replace demo contact details before publishing.
function getProducts(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||seedProducts}catch{return seedProducts}}
function saveProducts(items){localStorage.setItem(STORE_KEY,JSON.stringify(items))}
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return []}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart))}
const money=n=>Number(n).toLocaleString("uz-UZ")+" so‘m";
const $=s=>document.querySelector(s);
let activeCategory="Barchasi";
function toast(message){const el=$("#toast");if(!el)return;el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function renderProducts(){
 const grid=$("#productGrid");if(!grid)return;
 const products=getProducts().filter(p=>activeCategory==="Barchasi"||p.category===activeCategory);
 grid.innerHTML=products.length?products.map((p,i)=>`<article class="product-card" style="animation-delay:${i*45}ms"><div class="product-photo"><img loading="lazy" src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" onerror="this.src='https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=700&q=80'">${p.label?`<span class="product-label">${escapeHTML(p.label)}</span>`:""}</div><div class="product-info"><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description||"Mazali va yangi tayyorlangan.")}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Savatga qo‘shish">+</button></div></div></article>`).join(""):`<div class="empty-state">Bu bo‘limda hozircha mahsulot yo‘q.</div>`;
 grid.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
}
function escapeHTML(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(v=""){return escapeHTML(v)}
function addToCart(id){const cart=getCart(),found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart(cart);renderCart();toast("Mahsulot savatga qo‘shildi!")}
function changeQty(id,delta){let cart=getCart();const item=cart.find(x=>x.id===id);if(item)item.qty+=delta;cart=cart.filter(x=>x.qty>0);saveCart(cart);renderCart()}
function renderCart(){
 const cart=getCart(),products=getProducts(),items=$("#cartItems");if(!items)return;
 const count=cart.reduce((s,x)=>s+x.qty,0);$("#cartCount").textContent=count;
 let total=0;
 items.innerHTML=cart.length?cart.map(c=>{const p=products.find(x=>x.id===c.id);if(!p)return"";total+=p.price*c.qty;return `<div class="cart-row"><img src="${escapeAttr(p.image)}" alt=""><div><h4>${escapeHTML(p.name)}</h4><small>${money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${c.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><strong>${money(p.price*c.qty)}</strong></div>`}).join(""):`<div class="empty-state">🛒<br><br>Savatchangiz hozircha bo‘sh.</div>`;
 $("#cartTotal").textContent=money(total);
 items.querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.qty),Number(b.dataset.delta))));
}
function openCart(){ $("#cartDrawer").classList.add("show");$("#drawerBackdrop").classList.add("show");}
function closeCart(){ $("#cartDrawer").classList.remove("show");$("#drawerBackdrop").classList.remove("show");}
function initStore(){
 if(!localStorage.getItem(STORE_KEY))saveProducts(seedProducts);
 renderProducts();renderCart();
 $("#categories")?.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
 $("#openCart")?.addEventListener("click",openCart);$("#closeCart")?.addEventListener("click",closeCart);$("#drawerBackdrop")?.addEventListener("click",closeCart);
 $("#checkoutButton")?.addEventListener("click",()=>{if(!getCart().length){toast("Avval savatga mahsulot qo‘shing.");return}closeCart();$("#checkoutModal").classList.add("show")});
 $("#closeCheckout")?.addEventListener("click",()=>$("#checkoutModal").classList.remove("show"));
 $("#checkoutModal")?.addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("show")});
 $("#checkoutForm")?.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget),cart=getCart(),products=getProducts();const lines=cart.map(c=>{const p=products.find(x=>x.id===c.id);return p?`${p.name} x ${c.qty} — ${money(p.price*c.qty)}`:""}).filter(Boolean);const total=cart.reduce((s,c)=>{const p=products.find(x=>x.id===c.id);return s+(p?p.price*c.qty:0)},0);const msg=`Yangi buyurtma\nIsm: ${f.get("name")}\nTelefon: ${f.get("phone")}\nManzil: ${f.get("address")}\nMahsulotlar:\n${lines.join("\n")}\nJami: ${money(total)}\nIzoh: ${f.get("note")||"Yo‘q"}`;localStorage.setItem("flame_last_order",msg);saveCart([]);renderCart();e.currentTarget.reset();$("#checkoutModal").classList.remove("show");toast("Buyurtma ma’lumoti tayyorlandi. Telefon orqali tasdiqlang.") ;alert(msg)});
 $("#menuToggle")?.addEventListener("click",()=>{const nav=$(".desktop-nav");nav.style.display=nav.style.display==="flex"?"none":"flex";nav.style.position="absolute";nav.style.top="68px";nav.style.left="0";nav.style.right="0";nav.style.padding="20px";nav.style.background="#fff";nav.style.flexDirection="column";nav.style.zIndex="30"});
}
document.addEventListener("DOMContentLoaded",initStore);
