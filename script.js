//your JS code here. If required.
const items = document.querySelectorAll('li');

for(let i=0; i<items.length; i++){
	if(items[i].id == 'level'){
		alert(`The level of the element id: ${i}`);
	}
}