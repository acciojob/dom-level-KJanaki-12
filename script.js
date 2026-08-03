const targetElement = document.getElementById('level');

let domLevel = 0;

let currentElement = targetElement.parentNode;
if(currentElement){
	while (currentElement) {
    domLevel++; 
    currentElement = currentElement.parentNode;
}
}


alert(`The level of the element is: ${domLevel}`);
