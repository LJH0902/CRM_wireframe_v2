(function(){
  const SIDEBAR_STATE_KEY="sidebarState";
  function qsa(r,s){return Array.from((r||document).querySelectorAll(s));}
  function qs(r,s){return (r||document).querySelector(s);}
  function getKey(h,i){const k=h?.dataset?.group;if(k)return k;const t=(h?.textContent||"").trim().replace(/\s+/g,"_");return t||String(i);}
  function getState(){try{return JSON.parse(localStorage.getItem(SIDEBAR_STATE_KEY)||"{}");}catch(e){return{};}}
  function setState(o){try{localStorage.setItem(SIDEBAR_STATE_KEY,JSON.stringify(o||{}));}catch(e){}}
  function toggleGroup(header){
    const g=header.closest(".nav-group,.menu-group"); if(!g) return;
    const st=getState(); const idx=qsa(document,".nav-group,.menu-group").indexOf(g); const key=getKey(header,idx);
    const exp=!g.classList.contains("expanded"); g.classList.toggle("expanded",exp); header.setAttribute("aria-expanded",String(exp));
    st[key]=exp; setState(st);
  }
  function applyState(){
    const st=getState();
    qsa(document,".nav-group,.menu-group").forEach((g,i)=>{
      const h=qs(g,".nav-group-header,.menu-header"); const key=getKey(h,i);
      const exp= st[key] ?? true; g.classList.toggle("expanded",exp); if(h) h.setAttribute("aria-expanded",String(exp));
    });
  }
  function bindHeaders(){
    qsa(document,".nav-group-header,.menu-header").forEach(h=>{
      h.setAttribute("role","button"); h.setAttribute("tabindex","0");
      h.addEventListener("click",()=>toggleGroup(h));
      h.addEventListener("keydown",(e)=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleGroup(h);} });
    });
  }
  function highlightActiveLink(){
    const file=location.pathname.split("/").pop()||"index.html";
    const links=qsa(document,".nav-submenu a,.submenu a,.sidebar a");
    links.forEach(a=>{
      const href=(a.getAttribute("href")||"").split("/").pop();
      if(href===file){
        a.classList.add("active");
        const group=a.closest(".nav-group,.menu-group");
        if(group){
          group.classList.add("expanded","has-active");
          const header=qs(group,".nav-group-header,.menu-header");
          header?.setAttribute("aria-expanded","true");
          header?.classList.add("active");
        }
      }
    });
  }
  function ensureThemeClass(){
    const root=document.documentElement;
    if(!root.classList.contains("theme-creatio")&&!document.body.classList.contains("theme-creatio")){
      root.classList.add("theme-creatio");
    }
  }
  function initSidebar(){
    ensureThemeClass(); bindHeaders(); applyState(); highlightActiveLink();
  }
  window.CRM=window.CRM||{}; window.CRM.initSidebar=initSidebar; window.CRM.highlightActiveLink=highlightActiveLink;
})();