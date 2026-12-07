// Початковий масив бібліотеки
let library = [
  { title: "1984", author: "Джордж Орвелл", year: 1949, genre: "Дистопія", available: true },
  { title: "Гаррі Поттер і філософський камінь", author: "Дж. К. Ролінґ", year: 1997, genre: "Фентезі", available: false },
  { title: "Володар перснів", author: "Дж. Р. Р. Толкін", year: 1954, genre: "Фентезі", available: true },
  { title: "Код да Вінчі", author: "Ден Браун", year: 2003, genre: "Детектив", available: true },
  { title: "Маленький принц", author: "Антуан де Сент-Екзюпері", year: 1943, genre: "Філософія", available: false }
];

// Функція для додавання нової книги
function addBook(lib, newBook) {
  lib.push(newBook);
  console.log(`Книга "${newBook.title}" додана до бібліотеки.`);
}

// Стрілкова функція для пошуку книг за автором
const findBooksByAuthor = (lib, author) => {
  const books = lib.filter(book => book.author.toLowerCase() === author.toLowerCase());
  console.log(`Книги автора "${author}":`);
  if (books.length === 0) {
    console.log("Книга не знайдена.");
  } else {
    books.forEach(book => {
      const status = book.available ? "Доступна" : "Видана";
      console.log(` - ${book.title} (${book.year}, ${book.genre}, ${status})`);
    });
  }
};

// Стрілкова функція для обчислення загальної кількості книг
const getTotalBooks = (lib) => {
  console.log(`Загальна кількість книг: ${lib.length}`);
  return lib.length;
};

// Функція для видалення книги за назвою
function removeBook(lib, title) {
  const index = lib.findIndex(book => book.title.toLowerCase() === title.toLowerCase());
  if (index !== -1) {
    lib.splice(index, 1);
    console.log(`Книга "${title}" видалена.`);
  } else {
    console.log("Книга не знайдена.");
  }
}

// Функція для зміни статусу доступності книги
function toggleAvailability(lib, title) {
  const book = lib.find(b => b.title.toLowerCase() === title.toLowerCase());
  if (book) {
    book.available = !book.available;
    const statusText = book.available ? "доступна" : "видана";
    console.log(`Статус книги "${book.title}" змінено на: ${statusText}.`);
  } else {
    console.log("Книга не знайдена.");
  }
}

// Демонстрація роботи програми
const newBook = { title: "Шерлок Холмс", author: "Артур Конан Дойл", year: 1887, genre: "Детектив", available: true };
addBook(library, newBook);
findBooksByAuthor(library, "Дж. К. Ролінґ");
getTotalBooks(library);
removeBook(library, "1984");
removeBook(library, "Неіснуюча книга");
toggleAvailability(library, "Володар перснів");
