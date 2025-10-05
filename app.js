

// function onClick() {
//     console.log("clicked");
// }

// // document.querySelector('button').addEventListener('click', onClick)


// const buttons = document.querySelectorAll('button');

// let array = [1, 2, 3, 4, 5];

// for( let button of buttons) {
//     //кнопки того же цвета что и указано на кнопке
//     button.style.backgroundColor = button.innerText;

//     button.addEventListener("click", (event) => {
//         // console.log(event.target.innerText);

//         //текст фона меняется при нажатии на кнопку
//         const color = event.target.innerText;

//         document.body.style.backgroundColor = color;
//     })

// }

//куда нажимаем в самом сайте инфаа
// document.addEventListener('click',(event) => console.log(event.target));

//вся информации без нажатии просто по направлению
// document.addEventListener("mousemove", (event) => console.log(event));

// document.querySelector("input").addEventListener("input", (event) => console.log(event.target.value));

// document.querySelector("focus").addEventListener("input",(event) => console.log(focused.target.value));

// document.querySelector("blur").addEventListener("input",(event) => console.log(blured.target.value));




const buttons = document.querySelectorAll("button");
const minusButton = buttons[0];
const plusButton = buttons[1];

const countElement = document.querySelector("p");

function plusFunction() {
    let a = Number(countElement.innerText);
    a++;
    countElement.innerText = a;
    countElement.style.color = "green";
}

function minusFunction() {
    let a = Number(countElement.innerText);
    if (a > 0) {
        a--;
        countElement.innerText = a;
        countElement.style.color = "red";
    }
}

plusButton.addEventListener("click", plusFunction);
minusButton.addEventListener("click", minusFunction);





const blockXY = document.querySelector ("#tracker");
const cords = document.querySelector ("#cords");

if (!blockXY || !cords) {
    console.log("Элементы не найдены");
    // return;
}


blockXY.addEventListener("mousemove", (event) => {
    const rect = blockXY.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    cords.innerHTML = "X: " + x + " Y:" + y;
});




// document.querySelector("input").addEventListener("input", (event) => console.log(event.target.value));


const inputColor = document.querySelector("input");

inputColor.addEventListener("input", () => {
    const color = inputColor.value.trim().toLowerCase();
    document.body.style.backgroundColor = color;


    if (document.body.style.backgroundColor === "") {
        document.body.style.backgroundColor = "white"; 
        console.log("Ошибка! Введите корректный цвет на английском");
    } else {
        console.log("Фон изменён на " + color);
    }
});
