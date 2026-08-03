const targetElement = document.getElementById('level');

let domLevel = 0;

let currentElement = targetElement;
if(currentElement){
	while (currentElement) {
    domLevel++; 
    currentElement = currentElement.parentNode;
}
}


alert(`The level of the element is: ${domLevel-1}`);
