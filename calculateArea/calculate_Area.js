let length;
let width;


function calculateArea() {
    length = parseFloat(document.getElementById('length').value);
    width = parseFloat(document.getElementById('width').value);

    let area = length * width;

    document.getElementById('area_result').innerText = `The area of the rectangle is: ${area}`;
   }

function groceryTracker() {
    let grocery1 = parseFloat(document.getElementById('grocery1').value);
    let grocery2 = parseFloat(document.getElementById('grocery2').value);
    let grocery3 = parseFloat(document.getElementById('grocery3').value);

    let amount = grocery1 + grocery2 + grocery3;

    document.getElementById('grocery_result').innerText = `The total amount is: ${amount}`;
   }