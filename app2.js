document.querySelector(`.funny`).innerHTML = `maybe u should click it`;

document.querySelector(`.funny`).style.fontSize = `16px`
//telling html what its gonna turn into when the button get clicked
function funny__btn(){
    document.querySelector(`.funny`).textContent = `nigger`
    console.log(`clicked`);
}