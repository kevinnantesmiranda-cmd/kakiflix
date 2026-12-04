const TITLES = [
 {id:"stranger-things",title:"Stranger Things",type:"Série",year:"2016",age:"16",genre:"Ficção científica",cover:"stranger-things.jpg",bg:"stranger-things.jpg",description:"Quando um garoto desaparece em uma pequena cidade, seus amigos e familiares encontram mistérios, experimentos secretos e forças sobrenaturais. Uma aventura cheia de suspense, amizade e descobertas.",trend:true},
 {id:"round-6",title:"Round 6",type:"Série",year:"2021",age:"16",genre:"Suspense",cover:"round-6.jpg",bg:"round-6.jpg",description:"Participantes enfrentam desafios inesperados em uma competição misteriosa. A cada etapa, alianças são testadas e decisões difíceis mudam o rumo do jogo.",trend:true},
 {id:"f1",title:"F1: Dirigir para Viver",type:"Série",year:"2019",age:"10",genre:"Documentário",cover:"f1.jpg",bg:"f1.jpg",description:"Acompanhe os bastidores do automobilismo, a pressão das pistas e as histórias dos pilotos e equipes em uma temporada cheia de velocidade e emoção.",trend:true},
 {id:"lift",title:"Lift: Roubo nas Alturas",type:"Filme",year:"2024",age:"12",genre:"Ação",cover:"lift.jpg",bg:"lift.jpg",description:"Uma equipe especializada planeja um roubo extraordinário em pleno voo. Para dar certo, cada integrante precisa confiar em suas habilidades e no restante do grupo.",trend:true},
 {id:"jaula-mental",title:"Jaula Mental",type:"Filme",year:"2022",age:"16",genre:"Suspense",cover:"jaula-mental.jpg",bg:"jaula-mental.jpg",description:"Dois investigadores procuram respostas em um caso complexo e entram em um jogo psicológico no qual nada é exatamente o que parece.",trend:true},
 {id:"o-protetor",title:"O Protetor",type:"Filme",year:"2014",age:"16",genre:"Ação",cover:"o-protetor.jpg",bg:"o-protetor.jpg",description:"Um homem de passado misterioso decide ajudar quem não consegue se defender. Sua vida tranquila muda quando precisa enfrentar uma rede perigosa.",trend:false},
 {id:"moonfall",title:"Moonfall",type:"Filme",year:"2022",age:"12",genre:"Ficção científica",cover:"moonfall.jpg",bg:"moonfall.jpg",description:"Uma força misteriosa ameaça tirar a Lua de sua órbita. Uma equipe improvável tenta descobrir o que está acontecendo e impedir uma catástrofe global.",trend:false},
 {id:"alma-de-cacador",title:"Alma de Caçador",type:"Filme",year:"2024",age:"16",genre:"Ação",cover:"alma-de-cacador.jpg",bg:"alma-de-cacador.jpg",description:"Um antigo agente é levado de volta a um mundo de conflitos quando uma ameaça inesperada coloca pessoas importantes em perigo.",trend:false},
 {id:"o-abismo",title:"O Abismo",type:"Filme",year:"2023",age:"14",genre:"Suspense",cover:"o-abismo.jpg",bg:"o-abismo.jpg",description:"Uma comunidade precisa lidar com uma situação extrema enquanto tenta encontrar respostas e manter todos em segurança.",trend:false},
 {id:"encurralados",title:"Encurralados",type:"Filme",year:"2023",age:"14",genre:"Suspense",cover:"encurralados.jpg",bg:"encurralados.jpg",description:"Uma situação inesperada transforma um dia comum em uma corrida contra o tempo. Cada escolha pode revelar uma nova pista.",trend:false}
];
const $ = s => document.querySelector(s);
const asset = (folder,file) => `img/${folder}/${file}`;
const getSaved = () => {try{return JSON.parse(localStorage.getItem("kakflix-list")||"[]")}catch{return []}};
const setSaved = list => localStorage.setItem("kakflix-list",JSON.stringify(list));
function card(item){
 const saved=getSaved().includes(item.id);
 return `<article class="movie-card" data-id="${item.id}">
  <a href="detalhe.html?filme=${item.id}" aria-label="Ver detalhes de ${item.title}"><img src="${asset("capas",item.cover)}" alt="Capa de ${item.title}" loading="lazy"></a>
  <div class="movie-card-info"><h3 class="movie-card-title">${item.title}</h3><div class="movie-card-meta"><span>${item.year}</span><span class="age">${item.age}</span><span>${item.type}</span></div>
  <div class="card-actions"><button type="button" class="save-button ${saved?"saved":""}" data-save="${item.id}" aria-label="${saved?"Remover da":"Adicionar à"} minha lista">${saved?"✓":"＋"}</button><a class="card-details" href="detalhe.html?filme=${item.id}" aria-label="Mais informações">ⓘ</a></div></div>
 </article>`;
}
function renderRow(selector,items){const el=$(selector);if(el)el.innerHTML=items.map(card).join("")}
function renderCatalog(){
 renderRow("#trendingRow",TITLES.filter(x=>x.trend));
 renderRow("#seriesRow",TITLES.filter(x=>x.type==="Série"));
 renderRow("#moviesRow",TITLES.filter(x=>x.type==="Filme"));
 renderSaved();
}
function renderSaved(){
 const saved=getSaved();const items=TITLES.filter(x=>saved.includes(x.id));
 renderRow("#myListRow",items);
 const empty=$("#emptyList");if(empty)empty.hidden=items.length>0;
}
document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-save]");
 if(btn){e.preventDefault();e.stopPropagation();const id=btn.dataset.save;let saved=getSaved();saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];setSaved(saved);renderCatalog();return}
});
function setupProfiles(){
 const screen=$("#profileScreen");if(!screen)return;
 const params=new URLSearchParams(location.search);
 const shouldChoose=!sessionStorage.getItem("kakflix-profile")||params.has("trocar-perfil");
 if(shouldChoose)screen.classList.add("show");
 document.querySelectorAll(".profile-choice").forEach(btn=>btn.addEventListener("click",()=>{
  const name=btn.dataset.profile;sessionStorage.setItem("kakflix-profile",name);
  $("#currentProfile").textContent=name;
  const avatar=btn.querySelector("img").getAttribute("src");
  document.querySelectorAll(".current-avatar").forEach(img=>img.src=avatar);
  screen.classList.remove("show");
 }));
 $("#switchProfile")?.addEventListener("click",()=>{screen.classList.add("show");$("#profileDropdown").classList.remove("show")});
 $("#profileToggle")?.addEventListener("click",()=>$("#profileDropdown").classList.toggle("show"));
 $("#manageProfiles")?.addEventListener("click",()=>{});
 const name=sessionStorage.getItem("kakflix-profile");if(name)$("#currentProfile").textContent=name;
}
function setupSearch(){
 const input=$("#searchInput");if(!input)return;
 const catalog=$("#catalog"),heading=$("#searchHeading"),results=$("#searchResults");
 const params=new URLSearchParams(location.search);const initial=params.get("busca");
 function search(value){
  const q=value.trim().toLocaleLowerCase("pt-BR");
  const found=TITLES.filter(x=>(x.title+" "+x.type+" "+x.genre).toLocaleLowerCase("pt-BR").includes(q));
  catalog.classList.toggle("searching",!!q);heading.hidden=!q;results.hidden=!q;
  if(q){$("#searchHeading h2").textContent=`Resultados para “${value}”`;results.innerHTML=found.map(card).join("")||'<p class="empty-list">Nenhum título encontrado. Tente outra busca.</p>'}
 }
 input.addEventListener("input",()=>search(input.value));
 $("#clearSearch")?.addEventListener("click",()=>{input.value="";search("")});
 if(initial){input.value=initial;search(initial)}
 document.addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement!==input){e.preventDefault();input.focus()}if(e.key==="Escape"){input.value="";search("");input.blur()}});
}
function setupDetail(){
 const page=$("#detailPage");if(!page)return;
 const id=new URLSearchParams(location.search).get("filme")||"stranger-things";
 const item=TITLES.find(x=>x.id===id)||TITLES[0];
 document.title=`Kakflix — ${item.title}`;
 $("#detailBackdrop").style.backgroundImage=`url("${asset("fundos",item.bg)}")`;
 $("#detailPoster").src=asset("capas",item.cover);$("#detailPoster").alt=`Capa de ${item.title}`;
 $("#detailTitle").textContent=item.title;
 $("#detailMeta").innerHTML=`<span>${item.year}</span><span class="age">${item.age}</span><span>${item.type}</span><span>${item.genre}</span>`;
 $("#detailDescription").textContent=item.description;
 const button=$("#saveButton");
 function update(){const saved=getSaved().includes(item.id);button.textContent=saved?"✓ Na minha lista":"＋ Minha lista"}
 update();button.addEventListener("click",()=>{let list=getSaved();list=list.includes(item.id)?list.filter(x=>x!==item.id):[...list,item.id];setSaved(list);update()});
 $("#playButton").addEventListener("click",()=>{alert("Este é um catálogo demonstrativo. Adicione aqui o link ou o player autorizado do título.")});
}
renderCatalog();setupProfiles();setupSearch();setupDetail();