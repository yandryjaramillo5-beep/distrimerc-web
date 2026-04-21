let STATE = {products:[],cart:[]};

// DEMO LOAD
document.addEventListener("DOMContentLoaded",()=>{
 STATE.products=[
  {id:1,nombre:"Repuesto A",precio:10,stock:5,activo:true},
  {id:2,nombre:"Repuesto B",precio:20,stock:0,activo:false}
 ];
 renderProducts();
 loadCart();
});

// RENDER
function renderProducts(){
 const container=document.getElementById("products");
 container.innerHTML="";
 STATE.products.filter(p=>p.activo!==false).forEach(p=>{
  container.innerHTML+=`
   <div class="product">
     <h3>${p.nombre}</h3>
     <p>$${p.precio}</p>
     <button onclick="addToCart(${p.id})">Agregar</button>
   </div>`;
 });
}

// CART
function addToCart(id){
 const p=STATE.products.find(x=>x.id==id);
 const existing=STATE.cart.find(x=>x.id==id);
 if(existing) existing.qty++;
 else STATE.cart.push({...p,qty:1});
 saveCart();
 renderCart();
}

function saveCart(){
 localStorage.setItem("cart",JSON.stringify(STATE.cart));
 document.getElementById("cartCount").textContent=STATE.cart.length;
}

function loadCart(){
 STATE.cart=JSON.parse(localStorage.getItem("cart"))||[];
 renderCart();
}

function renderCart(){
 const el=document.getElementById("cartItems");
 if(!el)return;
 el.innerHTML="";
 STATE.cart.forEach(p=>{
  el.innerHTML+=`
   <div>
    ${p.nombre} x${p.qty}
    <button onclick="removeItem(${p.id})">❌</button>
   </div>`;
 });
}

function removeItem(id){
 STATE.cart=STATE.cart.filter(p=>p.id!=id);
 saveCart();
 renderCart();
}

function openCart(){
 document.getElementById("cartPanel").style.display="block";
}

// CHECKOUT
function checkoutWhatsApp(){
 document.getElementById("checkoutModal").style.display="block";
}

function confirmarCompra(){
 const nombre=document.getElementById("nombre").value;
 const apellido=document.getElementById("apellido").value;
 const ruc=document.getElementById("ruc").value;
 const direccion=document.getElementById("direccion").value;
 const telefono=document.getElementById("telefono").value;

 if(!nombre||!apellido||!ruc||!direccion||!telefono){
  alert("Completa datos");
  return;
 }

 let detalle=STATE.cart.map(p=>`• ${p.nombre} x${p.qty}`).join("\n");
 let total=STATE.cart.reduce((t,p)=>t+p.precio*p.qty,0);

 let msg=`🛒 PEDIDO

${nombre} ${apellido}
${ruc}
${direccion}
${telefono}

${detalle}

TOTAL $${total}`;

 window.open(`https://wa.me/593989398870?text=${encodeURIComponent(msg)}`);
}
