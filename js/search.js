
document.addEventListener("DOMContentLoaded", () => {
 const form=document.getElementById("search-form"), input=document.getElementById("search-input"), results=document.getElementById("search-results");
 if(!form||!input||!results)return;
 const prefix=location.pathname.includes("/pages/")?"../":"";
 const pages=[
  {name:"Colecciones",category:"Catálogo",url:`${prefix}pages/colecciones.html`},
  {name:"Vestuario escénico",category:"Diseño personalizado",url:`${prefix}pages/contacto.html`},
  {name:"Nosotros",category:"Historia y esencia",url:`${prefix}pages/nosotros.html`},
  {name:"Contacto",category:"Atención y proyectos",url:`${prefix}pages/contacto.html`}
 ];
 const catalog=window.ROSE_PRODUCTS||[{id:"rose-001",name:"Pieza Editorial 01",category:"Dama"},{id:"rose-002",name:"Pieza Editorial 02",category:"Caballero"},{id:"rose-003",name:"Pieza Editorial 03",category:"Dama"},{id:"rose-004",name:"Pieza Editorial 04",category:"Caballero"},{id:"rose-005",name:"Essential R&C",category:"Nuevo"},{id:"rose-006",name:"Studio Signature",category:"Nuevo"}];
 function render(q){
  q=q.trim().toLowerCase();
  if(!q){results.classList.remove("open");results.innerHTML="";return;}
  const items=[
   ...catalog.map(p=>({name:p.name,category:p.category,url:`${prefix}pages/producto.html?id=${p.id}`,image:p.image})),
   ...pages
  ].filter(x=>`${x.name} ${x.category}`.toLowerCase().includes(q)).slice(0,7);
  results.innerHTML=items.length?items.map(x=>`<a class="search-result" href="${x.url}"><strong>${x.name}</strong><span>${x.category}</span></a>`).join(""):`<div class="search-empty">No encontramos resultados para “${q}”.</div>`;
  results.classList.add("open");
 }
 input.addEventListener("input",()=>render(input.value));
 form.addEventListener("submit",e=>{e.preventDefault();render(input.value)});
 document.addEventListener("click",e=>{if(!form.contains(e.target)&&!results.contains(e.target))results.classList.remove("open")});
});
