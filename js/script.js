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
const div1 = document.querySelector('div');
console.log(div1);//<div class="box" id="box"></div>