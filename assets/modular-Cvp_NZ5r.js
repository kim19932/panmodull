import{h as x}from"./house-link-C4XBz0Rk.js";const l=document.querySelectorAll(".btn"),c=document.querySelector(".indicator");document.querySelector(".button-container");const u=document.querySelectorAll(".options-grid");let r=Number(localStorage.getItem("activeTabIndex_modular"))||0;l[r]||(r=0);const g=l[r];l[r].classList.add("active");c.style.width=`${g.offsetWidth}px`;c.style.transform=`translateX(${g.parentElement.offsetLeft}px)`;l.forEach((e,a)=>{var o;e.classList.remove("active"),(o=u[a])==null||o.classList.remove("active")});l[r].classList.add("active");var w;(w=u[r])==null||w.classList.add("active");c.style.width=`${g.offsetWidth}px`;c.style.transform=`translateX(${g.offsetLeft}px)`;l.forEach((e,a)=>{e.addEventListener("click",function(){l.forEach(n=>n.classList.remove("active")),e.classList.add("active");const o=e.offsetWidth,p=e.parentElement.offsetLeft;c.style.transform=`translateX(${p}px)`,c.style.width=`${o}px`,u.forEach(n=>{n.classList.remove("active")}),u[a].classList.add("active"),localStorage.setItem("activeTabIndex_modular",a)})});function S(e,a){document.querySelectorAll(".options-grid").forEach((o,p)=>{const[n,v]=e[p];let L=v-n+1;n<=14&&v>=14&&L--;const h=o.querySelectorAll("button"),O=h.length>0?h[h.length-1]:null,$=h.length,M=L+$;let y=M%3;const d=document.createDocumentFragment();let m=[],A=$;for(let t=n;t<=v;t++){if(t===14)continue;let s="";const f=window.location.href.includes("_en");t>=17&&t<=38?s=f?`MODULAR HOUSE MH-${t}`:`DOM MODUŁOWY MH-${t}`:t>=40&&t<=43?s=f?`MODULAR OFFICE MH-${t}`:`BIURO MODUŁOWE MH-${t}`:t>=44&&t<=46?s=f?`MODULAR SAUNA MH-${t}`:`SAUNA MODUŁOWA MH-${t}`:t>=7&&t<=16&&(s=f?`MODULAR COTTAGE MH-${t}`:`DOMEK MODUŁOWY MH-${t}`);let D="Brak opisu";if(a&&Array.isArray(a)){const E=a.flat().find(U=>U.index===t);E&&E["short-info"]&&(D=E["short-info"])}const i=document.createElement("a");i.className="house-card",i.href=x(t),i.style.animationDelay=`${A*.2}s`,i.innerHTML=`
          <div class="image-wrapper">
            <img
              class="img-default"
              src="img/modular/${t}.jpg"
              alt="${s}"
              loading="lazy"
              width="350"
              height="177"
            />
            <img
              class="img-hover"
              src="img/modular_alt/${t}_alt.jpg"
              alt="${s} — ${f?"floor plan":"rzut (plan)"}"
              loading="lazy"
              width="350"
              height="177"
            />
          </div>
          <h2>${s}</h2>
          <p>${D}</p>
        `,A++,y>0&&$+d.childNodes.length+m.length>=M-y?m.push(i):d.appendChild(i)}if(m.length>0){const t=document.createElement("div");t.classList.add("row-last"),m.forEach(s=>t.appendChild(s)),d.appendChild(t)}O?O.after(d):o.prepend(d)})}const H=[[17,38],[40,43],[44,46],[7,16]],I=window.location.href.includes("_en"),_=I?"updated_data_en.json":"updated_data.json";fetch(_).then(e=>e.json()).then(e=>{S(H,e)}).catch(e=>console.error("Помилка завантаження JSON:",e));
