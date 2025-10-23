/**
 * Dom Manipulation
 * Eventlisteners
 * Timer
 * propogation -> Event bubble
 * Manipulation on elements
 * Event Deligation
 */

let counter=document.getElementById('count');
let inc=document.getElementById('inc');
let dec=document.getElementById('dec');

inc.addEventListener('click',function(){
    const{innerText}=counter
    counter.innerText=+innerText+1

})
dec.addEventListener('click',function(){
    const {innerText}=counter
    counter.innerText=+innerText-1
})

/************************** */

let f=document.querySelector('#fpara');
f.innerText="gola";
f.innerHTML='<h1>Hello</h1>'
f.textContent='<h1>Hello i am ....</h1>'

f.style.color='blue';
console.log(f.classList);

let c=document.getElementByClassName=('m')
console.log(c.classList);

let container=document.getElementById('container');
let newDiv=document.createElement('div');
newDiv.textContent="i Am a new One";
newDiv.classList.add('box');

container.append(newDiv);

//newDiv.remove();