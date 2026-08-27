
window.ROSE_PRODUCTS = [
 {id:"rose-001",name:"Pieza Editorial 01",category:"Dama",price:185000,image:"../images/hero/hero-01.jpg",description:"Referencia visual provisional de una pieza editorial. La fotografía será reemplazada por el catálogo oficial."},
 {id:"rose-002",name:"Pieza Editorial 02",category:"Caballero",price:210000,image:"../images/hero/hero-02.jpg",description:"Referencia visual provisional para la colección masculina."},
 {id:"rose-003",name:"Pieza Editorial 03",category:"Dama",price:195000,image:"../images/hero/hero-03.jpg",description:"Referencia visual provisional para una silueta contemporánea."},
 {id:"rose-004",name:"Pieza Editorial 04",category:"Caballero",price:225000,image:"../images/hero/hero-04.jpg",description:"Referencia visual provisional para una pieza de carácter escénico."},
 {id:"rose-005",name:"Essential R&C",category:"Nuevo",price:160000,image:"../images/hero/hero-02.jpg",description:"Producto provisional preparado para el próximo catálogo."},
 {id:"rose-006",name:"Studio Signature",category:"Nuevo",price:240000,image:"../images/hero/hero-04.jpg",description:"Pieza conceptual provisional de Rose Studio."}
];

window.roseMoney = value => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);

window.getCart = () => {
 try { return JSON.parse(localStorage.getItem("roseCart")) || []; } catch { return []; }
};

window.saveCart = cart => {
 localStorage.setItem("roseCart",JSON.stringify(cart));
 document.dispatchEvent(new CustomEvent("roseCartUpdated"));
};

window.addToCart = (id,size="M",quantity=1) => {
 const product = ROSE_PRODUCTS.find(p=>p.id===id);
 if(!product) return;
 const cart = getCart();
 const existing = cart.find(i=>i.id===id && i.size===size);
 if(existing) existing.quantity += quantity;
 else cart.push({id,size,quantity,image:product.image,name:product.name,price:product.price});
 saveCart(cart);
};

window.removeFromCart = (id,size) => saveCart(getCart().filter(i=>!(i.id===id && i.size===size)));
window.changeCartQuantity = (id,size,delta) => {
 const cart=getCart(); const item=cart.find(i=>i.id===id&&i.size===size);
 if(!item) return;
 item.quantity=Math.max(1,item.quantity+delta);
 saveCart(cart);
};

window.cartSubtotal = () => getCart().reduce((sum,i)=>sum+(i.price*i.quantity),0);

document.addEventListener("roseCartUpdated",()=>window.updateCartCount?.());
