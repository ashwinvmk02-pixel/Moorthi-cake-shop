
const toggle=document.querySelector('.toggle'),nav=document.querySelector('.nav');
if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});
const form=document.querySelector('#enquiry');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello Moorthi Cake Shop!%0AName: ${d.get('name')}%0APhone: ${d.get('phone')}%0ARequirement: ${d.get('message')}`;window.location.href=`https://wa.me/919000000000?text=${msg}`});
