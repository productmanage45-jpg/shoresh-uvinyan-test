"use strict";
/* Illustrations are inline so the same artwork works in the portable edition. */
const studioPaths={
 home:"M3 10 12 3l9 7v10H15v-7H9v7H3Z",
 learn:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
 5:"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4m8-1h.1m2-2h.1",
 6:"M4 20V10h4v10zm6 0V4h4v16zm6 0v-7h4v7z",
 7:"M5 4h14v16H5zM9 9h6m-6 4h6m-6 4h3M3 8h3m-3 8h3",
 user:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21q0-6 8-6t8 6",
 arrow:"M4 12h15m-6-6 6 6-6 6",check:"m5 12 5 5 9-10",
 medal:"M8 13 6 22l6-3 6 3-2-9M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z"
};
function studioIcon(key){
 const i=el("span","lineIcon");
 i.setAttribute("aria-hidden","true");
 i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+studioPaths[key]+'"/></svg>';
 return i;
}
function studioBook(){
 const art=el("span","bookArt");art.setAttribute("aria-hidden","true");
 art.innerHTML=`<svg viewBox="0 0 410 246" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="paperA"><stop stop-color="#fff"/><stop offset=".73" stop-color="#fafaff"/><stop offset="1" stop-color="#c6ccfa"/></linearGradient>
 <linearGradient id="paperB"><stop stop-color="#e1e4ff"/><stop offset=".42" stop-color="#fff"/><stop offset="1" stop-color="#fcfaff"/></linearGradient>
 <linearGradient id="sunTile" x2=".3" y2="1"><stop stop-color="#ffe78d"/><stop offset="1" stop-color="#ffb837"/></linearGradient>
 <linearGradient id="mintTile" x2=".3" y2="1"><stop stop-color="#97ffe6"/><stop offset="1" stop-color="#39d9b8"/></linearGradient>
 <path id="glint" d="M0-13Q1-1 11 0 1 1 0 13-1 1-11 0-1-1 0-13"/>
 </defs>
 <circle cx="207" cy="133" r="116" fill="#c6cdff" opacity=".13"/>
 <ellipse cx="207" cy="218" rx="135" ry="12" fill="#25158b" opacity=".3"/>
 <g fill="#ffe382"><use href="#glint" x="53" y="98"/><use href="#glint" x="331" y="55"/></g>
 <g fill="white"><use href="#glint" transform="translate(153 42) scale(.7)"/><use href="#glint" transform="translate(372 135) scale(.8)"/><circle cx="76" cy="59" r="3"/><circle cx="302" cy="34" r="2.7"/><circle cx="44" cy="166" r="3"/></g>
 <g transform="rotate(-5 209 170)">
 <path d="M56 136Q122 114 206 153Q275 116 356 136L372 201Q374 210 366 210Q267 195 218 221H195Q128 197 48 210Q40 210 42 201Z" fill="#221e79"/>
 <path d="M63 130Q138 113 206 154Q284 111 348 130L362 201Q276 184 206 215Q135 185 50 201Z" fill="#b2bdf4"/>
 <path d="M60 191Q135 177 206 209Q272 175 353 191M62 185Q134 170 206 204Q278 170 351 185" fill="none" stroke="#eef0ff" stroke-width="3"/>
 <path d="M206 204Q135 171 61 184L77 115Q146 102 206 145Z" fill="url(#paperA)"/>
 <path d="M206 204Q272 170 351 184L335 115Q273 99 206 145Z" fill="url(#paperB)"/>
 <path d="M98 141q45-3 80 17m-84-5q49-3 84 17m-86-5q36-3 63 8m80-15q35-20 77-17m-77 29q38-20 81-17m-70 24q29-12 56-12" stroke="#c7cff3" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M282 178q7-2 20-1l5 48-12-8-9 9Z" fill="#ff7667"/>
 </g>
 <g transform="translate(92 71) rotate(-16 29 29)"><rect y="5" width="56" height="56" rx="13" fill="#0aab9a"/><rect width="56" height="56" rx="13" fill="url(#mintTile)"/><text x="28" y="40" fill="#106367">ג</text></g>
 <g transform="translate(174 20) rotate(7 35 35)"><rect y="6" width="70" height="70" rx="16" fill="#e48c28"/><rect width="70" height="70" rx="16" fill="url(#sunTile)"/><text x="35" y="50" style="font-size:52px" fill="#844405">ב</text></g>
 <g transform="translate(264 61) rotate(16 28 28)"><rect y="5" width="56" height="56" rx="13" fill="#db4b68"/><rect width="56" height="56" rx="13" fill="#ff8c98"/><text x="28" y="40" fill="#801d4b">א</text></g>
 </svg>`;
 return art;
}
const studioArt={
 d4:`<path d="M39 66V38M39 59 28 70m11-11 12 11" fill="none" stroke="#168767" stroke-width="5" stroke-linecap="round"/><path d="M40 45Q36 10 71 10Q72 46 40 45" fill="#15b58b"/><path d="M40 45 71 10Q72 46 40 45" fill="#008d78"/><path d="M39 54Q38 22 9 24Q7 54 39 54" fill="#76d77d"/><path d="M39 54 9 24Q7 54 39 54" fill="#40bf79"/>`,
 d5:`<g transform="rotate(-10 40 40)"><path d="M7 33h29v32H13q-6 0-6-6Z" fill="#ff9952"/><path d="M7 33 20 23h28L36 33" fill="#ffd37d"/><path d="M36 33 48 23v31L36 65" fill="#db612e"/><path d="M40 34h29v25q0 6-6 6H40" fill="#7883ff"/><path d="m40 34 9-9h28l-8 9" fill="#aebcff"/><path d="m69 34 8-9v28l-8 9" fill="#5049cf"/><rect x="25" y="4" width="29" height="26" rx="6" fill="#ffcb4c"/><path d="M35 17h9m-4-5v10M17 48h9m24 0h9" stroke="white" stroke-width="4" stroke-linecap="round"/></g>`,
 d2:`<circle cx="38" cy="43" r="25" fill="#fff"/><path d="M63 48a25 25 0 1 1-7-23" stroke="#8971f9" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M63 10 65 34 41 32Z" fill="#6246dc"/><path d="m27 43 8 8 14-17" fill="none" stroke="#6246dc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
 dpl:`<path fill="#f2a234" d="m40 5 11 23 25 4-18 17 5 25-23-12-23 12 5-25L4 32l25-4Z"/>`
};
function studioTile(k){
 const a=el("span","tileArt");a.setAttribute("aria-hidden","true");
 a.innerHTML='<svg viewBox="0 0 80 80">'+studioArt[k]+'</svg>';return a;
}
