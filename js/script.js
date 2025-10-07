'use strict';
//вместилище информации
const box = document.getElementById('box'); //метод-->('i#')--> id должен быть только один на странице
//сначала всегда обращаемся к document

console.log(box);//-->в консоле браузера видим <div class="box" id="box"></div>


//мы можем получать элементы через названия тегов(div,button)-->но их много на странице!--> мы возьмем все эти элементы и получим их в псевдомассиве(не имеют методов)
const btns = document.getElementsByTagName('button');//в ('') название тега который я хочу найти
//сейчас мы в переменную btns получили не один элемент, а ПСЕВДОМАССИВ!
console.log(btns);//HTMLCollection(5) [button, button, button, button, button]

//как получить каждую отдельную кнопку, которая нас интересует? 
// например вторую //вариант1:
const btnss = document.getElementsByTagName('button')[1];
console.log(btnss);//<button>2</button>
//или вариант2:
const btnsss = document.getElementsByTagName('button');
console.log(btnsss[1]);//<button>2</button>

const circle = document.getElementsByClassName('circle');
console.log(circle);//HTMLCollection(3) [div.circle, div.circle, div.circle]


const hearts = document.querySelectorAll('.heart');//во внутрь () помещаем любой css селектор(*, id#, класс, псевдокласс, атрибуты...) //здесь мы используем селекторы--> так что обязательно ставим точку перед классом
//у этого метода есть один большой плюс-->у псевдомассивов нет методой, но querySelectorAll это исключение--> у него появляется метод forEach
console.log(hearts);//NodeList(3) [div.heart, div.heart, div.heart]
hearts.forEach(item => {
    console.log(item); //выводим поочередно все элементы в этом псевдомассиве hearts
    // <div class="heart">…</div>
    // <div class="heart">…</div>
    // <div class="heart">…</div>
});

const oneHeart = document.querySelector('.heart');
console.log(oneHeart); //<div class="heart">…</div>
//возвращает самый первый элемент который подходит под данный селектор
const div1= document.querySelector('div');
console.log(div1);//<div class="box" id="box"></div>

const box1 = document.getElementById('box'),
      btns1 = document.getElementsByTagName('button'), 
      circle1 = document.getElementsByClassName('circle'),
      hearts1 = document.querySelectorAll('.heart'),
      //or hearts1 = wrapper.querySelectorAll('.heart'),
      oneHeart1 = document.querySelector('.heart'),
      //or heart1 = wrapper.querySelector('.heart'),
      wrapper1 = document.querySelector('.wrapper');

console.dir(box1);//div#box.box--> получаем элемент в качестве объекта--> видим в консоле все свойства --> в поиск вводим свойство style --> раскрываем и видим объект внути объекта(все свойства в объекте style = inline свойства)
//хотим поменять свойство стилей у определенного элемента -->
box1.style.backgroundColor = 'blue'; //в ''
box1.style.width = '500px'; //в ''
// мы получили inline стили(самый большой приоритет): <div class="box" id="box" style="background-color: blue; width: 500px;"></div>
btns1[1].style.borderRadius = '100%'; //btn 2 стала овалом
//обязательно указываем [номер элемента]
circle1[0].style.backgroundColor = 'red';

//как назначить сразу несколько css стилей? --> свойство css text
box1.style.cssText = 'background-color: blue; width: 500px';//можем также через `${}` передавать параментры 


//как произвести действия сразу над несколькими элементами?-->цикл,for of,forEach(только с методом querySelectorAll)
// for (let i = 0; i < hearts1.length; i++) {//hearts1.length=кол-во элемнтов в этом псевдомассиве
//     hearts1[i].style.backgroundColor = 'blue';
// } 

//-->перебирающий метод forEach
hearts1.forEach(item => {//назовем каждое сердце item
    item.style.backgroundColor = 'blue';
})


//основные методы для работы с элементами страницы
const div = document.createElement('div'); //во внутрь (название тега, который создаем)--> элемент создан и существует внутри js file--> на странице он не появится

// const text = document.createTextNode('i was here');//текстовый узел = эл. без оболочки тега

div.classList.add('black'); //через точку пишем действия с нашим классом --> эл. создан, лежит в div, внутри js

//любой элемент можно вставить в конец,удалить, заменить.., но только по отношению к другому элементу

//современные методы для работы со страницей

document.body.append(div);//добавляем наш div в конец body, чтоб он появился на странице-->берем tag body как родителя и во внутрь(в самый конец) добавляем div--> в конце body видим <div class="black"></div>
// document.querySelector('.wrapper').append(div);//в конец wrapper с div class heart 
// wrapper1.append(div);

wrapper1.prepend(div); //вставляем элемент в начало родителя 

//before and after
hearts1[0].before(div); //перед первым сердцем черный квадрат
hearts1[0].after(div); ////за первым сердцем черный квадрат

//remove
circle1[0].remove(); //первый круг убираем

//replaceWith
hearts1[0].replaceWith(circle1[0]); //заменяем первое сердце первым кругом

//устаревшие методы для работы со страницей
// wrapper1.appendChild(div);
// wrapper1.insertBefore(div, hearts1[0]);//(что вставляем, перед каким элементом вставляем)
// wrapper1.removeChild(hearts[1]);
// wrapper1.replaceChild(circle1[0], hearts1[0]);//заменяем первое сердце первым кругом


//как добавлять текст/html код прямо в элементы?
div.innerHTML = "<h1>Hello World</h1>";//add text/html structure 

// div.textContent = "hello"; //only text

//afterbegin, beforeend, beforebegin, beforeend
div.insertAdjacentHTML("afterbegin", '<h2>hello</h2>'); //вставляет html код в начало нашего элемента
// <h2>hello</h2> <h1>Hello World</h1> 