const PRODUCTS_KEY="flame_products_v1",AUTH_KEY="flame_admin_auth_v1";
const defaultAuth={username:"admin",password:"admin123"};
const $=s=>document.querySelector(s);
let filter="Barchasi";
function products(){try{return JSON.parse(localStorage.getItem(PRODUCTS_KEY))||[]}catch{return[]}}
function save(items){localStorage.setItem(PRODUCTS_KEY,JSON.stringify(items))}
function auth(){try{return JSON.parse(localStorage.getItem(AUTH_KEY))||defaultAuth}catch{return defaultAuth}}
function setAuth(a){localStorage.setItem(AUTH_KEY,JSON.stringify(a))}
function money(n){return Number(n).toLocaleString("uz-UZ")+" so‘m"}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function notify(msg){const n=$("#notice");n.textContent=msg;n.classList.add("show");setTimeout(()=>n.classList.remove("show"),2200)}
function showDashboard(){ $("#loginView").hidden=true;$("#dashboardView").hidden=false;renderRows()}
function renderRows(){const all=products(),list=all.filter(p=>filter==="Barchasi"||p.category===filter);$("#adminProductRows").innerHTML=list.map(p=>`<tr><td><div class="product-cell"><img src="${esc(p.image)}" alt=""><div>${esc(p.name)}<small>${esc(p.description||"")}</small></div></div></td><td>${esc(p.category)}</td><td>${money(p.price)}</td><td><div class="row-actions"><button class="edit-btn" data-edit="${p.id}">Tahrirlash</button><button class="delete-btn" data-delete="${p.id}">O‘chirish</button></div></td></tr>`).join("");$("#adminEmpty").hidden=!!list.length;
 $("#adminProductRows").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editProduct(Number(b.dataset.edit)));
 $("#adminProductRows").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteProduct(Number(b.dataset.delete)))}
function openModal(id){$("#"+id).classList.add("open")}function closeModal(id){$("#"+id).classList.remove("open")}
function editProduct(id){const p=products().find(x=>x.id===id);if(!p)return;const f=$("#productForm");Object.entries(p).forEach(([k,v])=>{if(f.elements[k])f.elements[k].value=v});$("#productModalTitle").textContent="Mahsulotni tahrirlash";openModal("productModal")}
function deleteProduct(id){if(!confirm("Bu mahsulotni o‘chirmoqchimisiz?"))return;save(products().filter(p=>p.id!==id));renderRows();notify("Mahsulot o‘chirildi.")}
document.addEventListener("DOMContentLoaded",()=>{
 $("#loginForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget),a=auth();if(f.get("username")===a.username&&f.get("password")===a.password){sessionStorage.setItem("flame_admin_logged_in","yes");$("#loginError").textContent="";showDashboard()}else $("#loginError").textContent="Login yoki parol noto‘g‘ri."});
 if(sessionStorage.getItem("flame_admin_logged_in")==="yes")showDashboard();
 $("#logoutBtn").onclick=()=>{sessionStorage.removeItem("flame_admin_logged_in");location.reload()};
 $("#addProductBtn").onclick=()=>{$("#productForm").reset();$("#productForm").elements.id.value="";$("#productModalTitle").textContent="Yangi mahsulot";openModal("productModal")};
 $("#adminCategories").onclick=e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;$("#adminCategories").querySelectorAll("button").forEach(x=>x.classList.toggle("selected",x===b));renderRows()};
 $("#productForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget),all=products(),id=f.get("id")?Number(f.get("id")):Date.now(),p={id,name:f.get("name").trim(),category:f.get("category"),price:Number(f.get("price")),image:f.get("image").trim(),description:f.get("description").trim(),label:f.get("label").trim()};if(!p.name||!p.image||p.price<0)return;const idx=all.findIndex(x=>x.id===id);if(idx>=0)all[idx]=p;else all.unshift(p);save(all);closeModal("productModal");renderRows();notify("Mahsulot saqlandi!")};
 $("#settingsBtn").onclick=()=>{const f=$("#settingsForm");f.elements.username.value=auth().username;f.elements.current.value="";f.elements.password.value="";openModal("settingsModal")};
 $("#settingsForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget),a=auth();if(f.get("current")!==a.password){notify("Joriy parol noto‘g‘ri.");return}const newPassword=f.get("password");if(newPassword&&newPassword.length<6){notify("Yangi parol kamida 6 ta belgi bo‘lsin.");return}setAuth({username:f.get("username").trim(),password:newPassword||a.password});closeModal("settingsModal");notify("Hisob ma’lumotlari yangilandi.")};
 document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
 document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open")}));
});