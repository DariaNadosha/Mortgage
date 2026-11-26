var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=t((()=>{document.addEventListener(`DOMContentLoaded`,()=>{let e=document.querySelector(`.menu`),t=document.querySelector(`.hamburger`),n=document.querySelector(`.menu__close`),r=document.querySelector(`.promo`);e&&t&&n&&(t.addEventListener(`click`,()=>{e.classList.add(`menu--active`),t.classList.add(`hamburger--hidden`),r&&r.classList.add(`promo--overlay`)}),n.addEventListener(`click`,()=>{e.classList.remove(`menu--active`),t.classList.remove(`hamburger--hidden`),r&&r.classList.remove(`promo--overlay`)}),document.addEventListener(`click`,n=>{e.classList.contains(`menu--active`)&&!e.contains(n.target)&&!t.contains(n.target)&&(e.classList.remove(`menu--active`),t.classList.remove(`hamburger--hidden`),r&&r.classList.remove(`promo--overlay`))}))})})),r,i=e((()=>{r=[{name:`Justin`,role:`The master mind`,photo:`/src/img/justin.png`,meetText:`Meet Justin`,videoUrl:`https://youtube.com`,description:`Rates change, but every mortgage journey starts with a relationship. (Pssst...it’s not just about clicking a button)`,skills:[{icon:`/src/img/skills/deals.svg`,alt:`briefcase`,title:`Deals`},{icon:`/src/img/skills/compass.svg`,alt:`compass`,title:`Find the right way`},{icon:`/src/img/skills/database.svg`,alt:`database`,title:`Mortgage «database»`},{icon:`/src/img/skills/document.svg`,alt:`document`,title:`Docs master`}]},{name:`Scott`,role:`The educator`,photo:`/src/img/scott.png`,meetText:`Meet Scott`,videoUrl:`https://youtube.com`,description:`Rates change, but every mortgage journey starts with a relationship. (Pssst...it’s not just about clicking a button)`,skills:[{icon:`/src/img/skills/globe.svg`,alt:`globe`,title:`Linguist`},{icon:`/src/img/skills/home.svg`,alt:`home`,title:`Perfect place searcher`},{icon:`/src/img/skills/life-buoy.svg`,alt:`life-buoy`,title:`Helper`},{icon:`/src/img/skills/users.svg`,alt:`users`,title:`Communication Guru`}]}]}));function a(){let e=document.querySelector(`.team__cards`);e&&(e.innerHTML=r.map(e=>{let t=e.skills.map(e=>`
            <div class="item">
                <div class="item-circle">
                    <img src="${e.icon}" alt="${e.alt}" />
                </div>
                <div class="item-title">${e.title}</div>
            </div>
        `).join(``);return`
            <div class="card">
                <div class="card__video">
                    <img src="${e.photo}" alt="${e.name}" />
                </div>
                <div class="card__info">
                    <div class="card__video-play">
                        <a 
                            href="${e.videoUrl}" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            class="btn-play btn-play--blue"
                        >
                            <svg width="11" height="16" viewBox="0 0 11 16" fill="none" xmlns="http://w3.org">
                                <path d="M11 8L0 16V0L11 8Z" fill="white" />
                            </svg>
                        </a>
                        <p class="card__video-meet">${e.meetText}</p>
                    </div>
                    <div class="pretitle">${e.role}</div>
                    <div class="title-h3 card__name">${e.name}</div>
                    <hr class="divider divider__40 card__divider-short" />
                    <div class="text card__text">${e.description}</div>
                    <h3 class="card__skills">Skills</h3>
                    <hr class="divider divider__448 card__divider" />
                    <div class="card__items">
                        ${t}
                    </div>
                </div>
            </div>
        `}).join(``))}var o=e((()=>{i()}));function s(){let e=document.querySelector(`.journey__widget`);if(!e)return;let t=new IntersectionObserver(n=>{n.forEach(n=>{n.isIntersecting&&(e.classList.add(`is-visible`),t.unobserve(e))})},{threshold:.2});t.observe(e)}var c=e((()=>{}));function l(){let e=document.querySelectorAll(`.step-card`),t=document.querySelectorAll(`.timeline__circle`);if(!e.length||!t.length)return;function n(){e.forEach(e=>{e.classList.remove(`step-card--active`)}),t.forEach(e=>{e.classList.remove(`timeline__circle--active`)})}function r(r){n(),e[r].classList.add(`step-card--active`),t[r].classList.add(`timeline__circle--active`)}e.forEach((e,t)=>{e.addEventListener(`click`,()=>{r(t)}),e.addEventListener(`mouseenter`,()=>{r(t)}),e.addEventListener(`mouseleave`,()=>{n()})}),t.forEach((e,t)=>{e.addEventListener(`mouseenter`,()=>{r(t)}),e.addEventListener(`mouseleave`,()=>{n()})})}var u=e((()=>{}));async function d(){try{let e=await fetch(`https://dummyjson.com/comments?limit=10`);if(!e.ok)throw Error(`Ошибка загрузки отзывов`);let t=await e.json(),n=[`Emily Pearson`,`Michael Bronson`],r=[`Terms of your offer, how quickly you can turn things around and who your lenders is. advising, calling listing agents, to get your deal done, Offer-Stage advising, calling listing agents, to get your deal done.`,`Terms of your offer, how quickly you can turn things around and who your lenders is. advising, calling listing agents, to get your deal done, Offer-Stage advising, calling listing agents, to get your deal done.`],i=[`New York`,`Los Angeles`,`Chicago`,`Miami`,`Austin`,`Seattle`,`Boston`,`Denver`,`San Diego`,`Atlanta`],a=[`Engineer`,`Designer`,`Product Manager`,`Architect`,`Doctor`,`Teacher`,`Entrepreneur`,`Analyst`,`Marketing Lead`,`Developer`],o=[`/src/img/emily.png`,`/src/img/michael.png`],s=[`/src/img/icons/google.svg`,`/src/img/icons/zillow.svg`];return t.comments.map((e,t)=>({city:i[t%i.length],name:n[t]??e.user.fullName,position:a[t%a.length],photo:o[t%o.length],sourceIcon:s[t%s.length],text:r[t]??e.body}))}catch(e){return console.error(`Не удалось загрузить отзывы`,e),[]}}var f=e((()=>{}));async function p(){let e=document.querySelector(`.reviews__slider-track`),t=document.querySelector(`.reviews__slider-pagination`),n=document.querySelector(`.reviews__slider-counter`),r=document.querySelector(`.reviews__slider-btn--prev`),i=document.querySelector(`.reviews__slider-btn--next`);if(!e)return;let a=await d();if(!a.length)return;e.innerHTML=[...a,a.at(0)].map(e=>`
    <div class="reviews__slide">
    <div class="slider-card">
    <div class="slider-card__info">
        <img
            src="${e.photo}"
            alt="${e.name}"
            class="slider-card__photo"
        />
        <div class="slider-card__contact">
            <div class="pretitle">${e.city}</div>
            <div class="title-h3 slider-card__name">
                ${e.name}
                <img
                    src="${e.sourceIcon}"
                    alt="source_google_icon"
                    class="slider-card__source"
                />
            </div>

            <div class="text slider-card__position">${e.position}</div>
        </div>
    </div>

    <hr class="divider divider__415 slider-card__divider" />
    <div class="slider-card__content">
        <img
            src="/src/img/icons/left-quote.svg"
            alt="left-quote"
            class="slider-card__quote-icon"
        />
        <blockquote class="text slider-card__text">
            ${e.text}
        </blockquote>
    </div>
</div>
</div>
 `).join(``),t.innerHTML=a.map((e,t)=>`<div
                            class="reviews__slider-dot ${t===0?`reviews__slider-dot--active`:``} "
                        ></div>`).join(``);let o=0,s=!1,c=document.querySelector(`.reviews__slider-viewport`),l=e.querySelectorAll(`.reviews__slide`),u=t.querySelectorAll(`.reviews__slider-dot`),f=a.length;function p(){let e=String(o+1).padStart(2,`0`);n.innerHTML=`${e} <span>/${f}</span>`,u.forEach((e,t)=>{e.classList.toggle(`reviews__slider-dot--active`,t===o)})}function m(){s=!0;let e=l[0].offsetWidth+24;c.scrollTo({left:o*e,behavior:`smooth`}),p(),setTimeout(()=>{s=!1},900)}i?.addEventListener(`click`,()=>{o=(o+1)%f,m()}),r?.addEventListener(`click`,()=>{o=(o-1+f)%f,m()}),u.forEach((e,t)=>{e.addEventListener(`click`,()=>{o=t,m()})}),c.addEventListener(`scroll`,()=>{if(s)return;let e=l.item(0).offsetWidth+24,t=Math.round(c.scrollLeft/e);t!==o&&t<f&&(o=t,p())});let h=null;c.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>20){if(e.preventDefault(),h)return;o=e.deltaX>0?(o+1)%f:(o-1+f)%f,m(),h=setTimeout(()=>{h=null},400)}},{passive:!1})}var m=e((()=>{f()}));function h(e){let t=``;for(let n=1;n<=v;n++){let r=0;e>=n?r=100:e>n-1&&(r=(e-(n-1))*100),t+=`<span class="rating__card-stars-item">
                ★
                <span class="rating__card-stars-item-fill" style="width: ${r}%">★</span>
            </span>`}return t}function g(e){let t=e.icon?`<img src="${e.icon}" alt="${e.platform}" class="rating__card__icon" />`:``;return`
        <div class="rating__card">
            <div class="rating__card-body">
                <div class="pretitle">${e.rating} stars rating</div>
                <div class="title-h3 rating__card__title"> ${t}${e.platform}</div>
                <hr class="divider divider__196 rating__card__divider" />
                <div class="text rating__card__text">
                    Based on <span>${e.reviewsCount} reviews</span>
                </div>
            </div>
            <div class="rating__card-stars">
                ${h(e.rating)}
            </div>
        </div>
    `}function _(){let e=document.querySelector(`.reviews__rating`);if(!e)return;let t=y.map(g).join(``);e.insertAdjacentHTML(`beforeend`,t)}var v,y,b=e((()=>{v=5,y=[{platform:`Google`,rating:4.5,reviewsCount:85},{platform:`Zillow`,rating:4,reviewsCount:22,icon:`/src/img/icons/zillow-rating.svg`}]}));function x(e){return/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(e)}function S(){let e=document.querySelectorAll(`.email-form`);e.length&&e.forEach(e=>{let t=e.querySelector(`.email-form__input`);if(!t)return;let n=document.createElement(`div`);n.className=`form-message`,e.insertAdjacentElement(`afterend`,n),t.addEventListener(`input`,()=>{t.classList.remove(`input-error`),n.textContent=``}),e.addEventListener(`submit`,r=>{r.preventDefault();let i=t.value.trim();if(!i){t.classList.add(`input-error`),n.textContent=`Please enter your email address.`,n.className=`form-message form-message--error`;return}if(!x(i)){t.classList.add(`input-error`),n.textContent=`Please enter a valid email (e.g. name@example.com).`,n.className=`form-message form-message--error`;return}t.classList.remove(`input-error`),n.textContent=`Thank you! Check your inbox for the link.`,n.className=`form-message form-message--success`,e.reset()})})}var C=e((()=>{}));async function w(){let e=document.querySelector(`.webinar__speaker`);if(!e)return;let t=e.dataset.author;if(t)try{let n=(await(await fetch(`/authors.json`)).json())[t];if(!n)return;e.querySelectorAll(`.card`).forEach(e=>{let t=e.querySelector(`.pretitle`),r=e.querySelector(`.card__name`),i=e.querySelector(`.card__text`),a=e.querySelector(`.card__video-meet`),o=e.querySelector(`.card__video img`);t&&(t.textContent=n.role),r&&(r.textContent=n.name),i&&(i.textContent=n.bio),a&&(a.textContent=n.meetText),o&&(o.alt=n.name,o.src=e.classList.contains(`card--horizontal`)?n.photoHorizontal:n.photoVertical)})}catch(e){console.error(`Ошибка загрузки данных спикера:`,e)}}var T=e((()=>{})),E=t((()=>{n(),o(),c(),u(),m(),b(),C(),T(),a(),s(),l(),p(),_(),S(),w()}));export{E as t};