
const PRODUCTS=[{"code": "10001", "cat": "phones", "name": "iPhone 15 Pro", "price": 1250000, "icon": "📱", "desc": "Premium iPhone with titanium design, strong camera and fast performance.", "tags": ["256GB", "Titanium", "Popular"], "photos": ["📱", "📷", "🔋", "📦"]}, {"code": "10002", "cat": "phones", "name": "Samsung Galaxy S24 Ultra", "price": 980000, "icon": "📱", "desc": "Best seller Samsung phone with AI camera, zoom and strong battery.", "tags": ["AI Camera", "256GB", "Best Seller"], "photos": ["📱", "🔭", "🤖", "🔋"]}, {"code": "10003", "cat": "phones", "name": "Redmi Note 13 Pro", "price": 320000, "icon": "📱", "desc": "Affordable Android phone with good camera and smooth display.", "tags": ["Budget", "Fast", "New"], "photos": ["📱", "📷", "⚡", "📦"]}, {"code": "20001", "cat": "laptops", "name": "MacBook Air M2", "price": 1450000, "icon": "💻", "desc": "Thin and light MacBook for work, study and business.", "tags": ["M2", "8GB RAM", "Light"], "photos": ["💻", "⌨️", "🔋", "📦"]}, {"code": "20002", "cat": "laptops", "name": "HP EliteBook", "price": 620000, "icon": "💻", "desc": "Clean business laptop with SSD and good keyboard.", "tags": ["Core i5", "Business", "SSD"], "photos": ["💻", "⌨️", "🖥️", "📦"]}, {"code": "30001", "cat": "accessories", "name": "Fast Charger 20W", "price": 25000, "icon": "🔌", "desc": "Fast USB-C wall charger for iPhone and Android.", "tags": ["20W", "USB-C", "Fast"], "photos": ["🔌", "⚡", "🔋", "📦"]}, {"code": "30002", "cat": "accessories", "name": "Type-C Cable", "price": 8000, "icon": "🔋", "desc": "Strong Type-C cable for charging and data transfer.", "tags": ["1 Meter", "Strong", "Fast"], "photos": ["🔋", "🔌", "⚡", "📦"]}, {"code": "30003", "cat": "accessories", "name": "Shockproof Cover", "price": 10000, "icon": "🛡️", "desc": "Protective cover with shockproof edges.", "tags": ["Clear", "Strong", "New"], "photos": ["🛡️", "📱", "🧊", "📦"]}, {"code": "40001", "cat": "gaming", "name": "Game Controller", "price": 35000, "icon": "🎮", "desc": "Bluetooth controller for mobile gaming.", "tags": ["Bluetooth", "Phone", "Game"], "photos": ["🎮", "📱", "🔋", "📦"]}, {"code": "50001", "cat": "watches", "name": "Apple Watch", "price": 350000, "icon": "⌚", "desc": "Smart watch for notifications, sport and daily use.", "tags": ["Smart", "Sport", "New"], "photos": ["⌚", "🏃", "🔋", "📦"]}, {"code": "60001", "cat": "tablets", "name": "iPad 9th Gen", "price": 420000, "icon": "📲", "desc": "iPad for study, movies, work and family use.", "tags": ["Apple", "Study", "Tablet"], "photos": ["📲", "✏️", "🎬", "📦"]}];
const WA="9647504340858";
const money=n=>Number(n).toLocaleString()+" IQD";
function cart(){return JSON.parse(localStorage.getItem("cart")||"[]")}
function save(c){localStorage.setItem("cart",JSON.stringify(c));count()}
function count(){let n=cart().reduce((s,i)=>s+i.qty,0);document.querySelectorAll(".cartcount").forEach(e=>e.textContent=n)}
function add(code){let p=PRODUCTS.find(x=>x.code==code),c=cart(),i=c.find(x=>x.code==code);if(i)i.qty++;else c.push({code:p.code,name:p.name,price:p.price,icon:p.icon,qty:1});save(c);alert(p.name+" added to cart")}
function qty(code,d){let c=cart(),i=c.find(x=>x.code==code);if(!i)return;i.qty+=d;if(i.qty<1)c=c.filter(x=>x.code!=code);save(c);renderCart()}
function removeItem(code){save(cart().filter(x=>x.code!=code));renderCart()}
function renderCart(){let box=document.getElementById("cartItems"),tot=document.getElementById("cartTotal");if(!box)return;let c=cart();if(!c.length){box.innerHTML='<div class="card" style="padding:22px"><h3>Your cart is empty</h3><p>Add products first, a shocking but necessary step.</p><div class="actions"><a class="btn primary" href="categories.html">Browse Categories</a></div></div>';tot.textContent='0 IQD';return}box.innerHTML=c.map(i=>`<div class="cartitem"><div class="ci">${i.icon}</div><div><h3>${i.name}</h3><p>#${i.code}</p><div class="price">${money(i.price)}</div><div class="qty"><button class="secondary" onclick="qty('${i.code}',-1)">−</button><strong>${i.qty}</strong><button class="secondary" onclick="qty('${i.code}',1)">+</button></div></div><button class="danger" onclick="removeItem('${i.code}')">Remove</button></div>`).join("");tot.textContent=money(c.reduce((s,i)=>s+i.price*i.qty,0))}
function gps(){navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>document.getElementById("location").value=`https://www.google.com/maps?q=${p.coords.latitude},${p.coords.longitude}`,()=>alert("Location denied"))}
function checkout(e){e.preventDefault();let c=cart();if(!c.length)return alert("Cart is empty");let lines=c.map(i=>`#${i.code} - ${i.name} x${i.qty} = ${money(i.price*i.qty)}`).join("\n");let total=money(c.reduce((s,i)=>s+i.price*i.qty,0));let msg=`New Cart Order - Omran Store
Name: ${name.value}
Phone: ${phone.value}
Address: ${address.value}
Location: ${location.value}
Note: ${note.value}

Items:
${lines}

Total: ${total}`;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank")}
function tracking(){let code=document.getElementById("trackInput")?.value.trim(),cur=code?2:0,steps=["Create request order","Confirmed order","Preparing order","To delivery department","In the way for you","Delivered order"];let el=document.getElementById("steps");if(el)el.innerHTML=steps.map((s,i)=>`<div class="step ${i<cur?'done':i==cur?'active':''}"><div class="dot">${i+1}</div><div><strong>${s}</strong><p>Order status update</p></div></div>`).join("")}
function loginCustomer(){dashboard.innerHTML=`<div class="card" style="padding:18px"><h3>Welcome Customer</h3><p>Phone: ${customerPhone.value||'Not entered'}</p><p>Order: ${customerCode.value||'Not entered'}</p></div>`}
function loginAdmin(){if(adminUser.value==='admin'&&adminPass.value==='1234')adminPanel.style.display='block';else alert('Wrong login')}
window.addEventListener("load",()=>{count();renderCart();tracking()})

function toast(msg){
 let t=document.createElement('div');
 t.className='toast';
 t.innerHTML='✓ '+msg+' <a href="cart.html" style="color:white;font-weight:bold">View Cart</a>';
 document.body.appendChild(t);
 setTimeout(()=>t.classList.add('show'),50);
 setTimeout(()=>t.remove(),3000);
}
const oldAdd=add;
add=function(code){ oldAdd(code); toast('Added to cart'); }
function searchProducts(){
 let q=document.getElementById('searchProducts');
 if(!q) return;
 q.addEventListener('input',()=>{
  let v=q.value.toLowerCase();
  document.querySelectorAll('.product').forEach(p=>{
   p.style.display=p.innerText.toLowerCase().includes(v)?'block':'none';
  });
 });
}
window.addEventListener('load',searchProducts);
