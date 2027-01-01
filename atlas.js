const form=document.querySelector('.controls');
const [q,subject,reset]=form.children,rows=Array.from(document.querySelectorAll('.entry'));
const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/[’']/g,'');
const options=Array.from(subject.options).slice(1);
const index=rows.map(row=>{
 const tags=row.dataset.tags.split(',').filter(Boolean);
 return {row,tags,body:normalize([row.textContent,row.dataset.excerpt,...tags.map(i=>options[i].textContent)].join(' '))};
});
function update(){
 const terms=normalize(q.value.trim()).split(/\s+/);
 let visible=0;
 for(const {row,tags,body} of index){
   row.hidden=(subject.value!==''&&!tags.includes(subject.value))||!terms.every(t=>body.includes(t));
   if(!row.hidden)visible++;
 }
 document.querySelector('output').value=visible+' / '+rows.length;
 document.querySelector('#empty').hidden=!!visible;
}
form.hidden=false;
q.oninput=subject.onchange=update;
reset.onclick=()=>{q.value=subject.value='';update();q.focus()};
