// элементы в DOM можно получить при помощи функции querySelector
const fruitsList = document.querySelector('.fruits__list'); // список карточек
const shuffleButton = document.querySelector('.shuffle__btn'); // кнопка перемешивания
const filterButton = document.querySelector('.filter__btn'); // кнопка фильтрации
const sortKindLabel = document.querySelector('.sort__kind'); // поле с названием сортировки
const sortTimeLabel = document.querySelector('.sort__time'); // поле с временем сортировки
const sortChangeButton = document.querySelector('.sort__change__btn'); // кнопка смены сортировки
const sortActionButton = document.querySelector('.sort__action__btn'); // кнопка сортировки
const kindInput = document.querySelector('.kind__input'); // поле с названием вида
const colorInput = document.querySelector('.color__input'); // поле с названием цвета
const weightInput = document.querySelector('.weight__input'); // поле с весом
const addActionButton = document.querySelector('.add__action__btn'); // кнопка добавления

// список фруктов в JSON формате
let fruitsJSON = `[
  {"kind": "Мангустин", "color": "фиолетовый", "weight": 13},
  {"kind": "Дуриан", "color": "зеленый", "weight": 35},
  {"kind": "Личи", "color": "розово-красный", "weight": 17},
  {"kind": "Карамбола", "color": "желтый", "weight": 28},
  {"kind": "Тамаринд", "color": "светло-коричневый", "weight": 22}
]`;

let fruits = JSON.parse(fruitsJSON);


const display = () => {
  fruitsList.innerHTML = ""; 

  fruits.forEach((fruit, index) => {
    const li = document.createElement('li');
    li.classList.add('fruit__item');

   
    const colorMap = {
      'фиолетовый': 'fruit_violet',
      'зеленый': 'fruit_green',
      'розово-красный': 'fruit_carmazin',
      'желтый': 'fruit_yellow',
      'светло-коричневый': 'fruit_lightbrown'
    };

    li.classList.add(colorMap[fruit.color] || 'fruit_violet');

    const info = document.createElement('div');
    info.classList.add('fruit__info');
    info.innerHTML = `
      <div>index: ${index}</div>
      <div>kind: ${fruit.kind}</div>
      <div>color: ${fruit.color}</div>
      <div>weight: ${fruit.weight}</div>
    `;

    li.appendChild(info);
    fruitsList.appendChild(li);
  });
};

display();


const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffleFruits = () => {
  let old = [...fruits];
  let result = [];

  while (fruits.length > 0) {
    let index = getRandomInt(0, fruits.length - 1);
    let item = fruits.splice(index, 1)[0];
    result.push(item);
  }

  let same = old.every((el, i) => el === result[i]);
  if (same) alert("Порядок не изменился! Перемешайте снова.");

  fruits = result;
};

shuffleButton.addEventListener('click', () => {
  shuffleFruits();
  display();
});


const filterFruits = () => {
  let min = parseInt(document.querySelector('.minweight__input').value);
  let max = parseInt(document.querySelector('.maxweight__input').value);

  fruits = fruits.filter(f => f.weight >= min && f.weight <= max);
};

filterButton.addEventListener('click', () => {
  filterFruits();
  display();
});


let sortKind = 'bubbleSort';
let sortTime = '-';

const colorPriority = [
  'красный', 'розово-красный', 'желтый', 'зеленый',
  'фиолетовый', 'синий', 'оранжевый', 'светло-коричневый'
];

const comparationColor = (a, b) =>
  colorPriority.indexOf(a.color) > colorPriority.indexOf(b.color);

const sortAPI = {
  bubbleSort(arr, comparation) {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        if (comparation(arr[j], arr[j + 1])) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
  },

  quickSort(arr, comparation) {
    function partition(items, left, right) {
      const pivot = items[Math.floor((left + right) / 2)];
      while (left <= right) {
        while (comparation(pivot, items[left])) left++;
        while (comparation(items[right], pivot)) right--;
        if (left <= right) {
          [items[left], items[right]] = [items[right], items[left]];
          left++;
          right--;
        }
      }
      return left;
    }

    function quick(items, left, right) {
      let index;
      if (items.length > 1) {
        index = partition(items, left, right);
        if (left < index - 1) quick(items, left, index - 1);
        if (index < right) quick(items, index, right);
      }
    }

    quick(arr, 0, arr.length - 1);
  },

  startSort(sort, arr, comparation) {
    const start = new Date().getTime();
    sort(arr, comparation);
    const end = new Date().getTime();
    sortTime = `${end - start} ms`;
  },
};

sortKindLabel.textContent = sortKind;
sortTimeLabel.textContent = sortTime;

sortChangeButton.addEventListener('click', () => {
  sortKind = sortKind === 'bubbleSort' ? 'quickSort' : 'bubbleSort';
  sortKindLabel.textContent = sortKind;
});

sortActionButton.addEventListener('click', () => {
  sortTimeLabel.textContent = 'sorting...';
  const sort = sortAPI[sortKind];
  sortAPI.startSort(sort, fruits, comparationColor);
  sortTimeLabel.textContent = sortTime;
  display();
});


addActionButton.addEventListener('click', () => {
  const kind = kindInput.value.trim();
  const color = colorInput.value.trim();
  const weight = parseInt(weightInput.value.trim());

  if (!kind || !color || !weight) {
    return alert('Заполните все поля!');
  }

  fruits.push({ kind, color, weight });
  display();
});
