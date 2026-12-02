//book- olio
const book = {
    //bookArray olion ominaisuudeksi
    bookArray: [
        { id_book: 1, name: "Hobitti eli sinne ja takaisin", author: "J.R.R. Tolkien", isbn: "9789510427927" },
        { id_book: 2, name: "Taru sormusten herrasta", author: "J.R.R. Tolkien", isbn: "9789510499399" },
        { id_book: 3, name: "Silmarillion", author: "J.R.R. Tolkien", isbn: "9789510091036" },
        { id_book: 4, name: "Keskeneräisten tarujen kirja", author: "J.R.R. Tolkien", isbn: "9789510134290" },
        { id_book: 5, name: "Húrinin lasten tarina", author: "J.R.R. Tolkien", isbn: "9789510333365" }
    ],

    //koko bookArrayn tulostus
    getAllBooks: function() {
        console.log(this.bookArray);
    },

    //valitaan tulostettava kirja
    getOneBook: function(x) {
        console.log(this.bookArray[x]);
    },

    //uuden kirjan lisäys
    addBook: function(id_book, name, author, isbn) {
        this.bookArray.push({
            id_book: id_book,
            name: name,
            author: author,
            isbn: isbn
        });
    }
};

//testi
console.log("Kaikki kirjat alussa");
book.getAllBooks();

console.log("Yksittäinen kirja (indeksi 1)");
book.getOneBook(1);

console.log("Lisätään uusi kirja");
book.addBook(6, "Beren ja Lúthien", "J.R.R. Tolkien", "9789510431887");

console.log("Kaikki kirjat lisäyksen jälkeen");
book.getAllBooks();
