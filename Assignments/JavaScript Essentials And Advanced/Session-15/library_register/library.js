class Book {
  constructor(title, author, copies) {
    this.title = title;
    this.author = author;
    this.copies = copies;
  }

  summary() {
    return `${this.title} by ${this.author} (${this.copies} copies)`;
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
    this.issued = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  findByTitle(title) {
    return this.books.find((book) => book.title === title);
  }

  issueBook(title, memberName) {
    const book = this.findByTitle(title);

    if (book && book.copies > 0) {
      book.copies--;

      this.issued.push({
        title: title,
        memberName: memberName,
      });

      return `Issued to ${memberName}`;
    }

    return "No copies left";
  }
}

const book1 = new Book("The Magic Garden", "Aarav Shah", 2);
const book2 = new Book("Dream of Stars", "Riya Patel", 3);
const book3 = new Book("Hidden World", "Karan Mehta", 4);
const book4 = new Book("Ocean Secrets", "Neha Joshi", 1);
const book5 = new Book("Future Mind", "Rahul Desai", 2);

console.log(book1.summary());
console.log(book2.summary());
console.log(book3.summary());
console.log(book4.summary());
console.log(book5.summary());

const library = new Library("City Library");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

console.log(library.findByTitle("The Magic Garden"));
console.log(library.findByTitle("Unknown Book"));

console.log(library.issueBook("The Magic Garden", "Kavya"));
console.log(library.issueBook("The Magic Garden", "Rohan"));
console.log(library.issueBook("The Magic Garden", "Isha"));

function displayBooks() {
  const tableBody = document.getElementById("bookTable");

  tableBody.innerHTML = "";

  library.books.forEach((book) => {
    tableBody.innerHTML += `
      <tr>
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.copies}</td>
      </tr>
    `;
  });
}

function issueBookFromForm() {
  const title = document.getElementById("bookTitle").value;
  const memberName = document.getElementById("memberName").value;

  const message = library.issueBook(title, memberName);

  document.getElementById("message").textContent = message;

  displayBooks();
}

displayBooks();
