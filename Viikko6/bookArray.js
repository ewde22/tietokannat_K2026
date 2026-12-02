//assosiatiivinen taulukko bookArray
const bookArray = [
    { id_book: 1, name: "Hobitti eli sinne ja takaisin", author: "J.R.R. Tolkien", isbn: "9789510427927" },
    { id_book: 2, name: "Taru sormusten herrasta", author: "J.R.R. Tolkien", isbn: "9789510499399" },
    { id_book: 3, name: "Silmarillion", author: "J.R.R. Tolkien", isbn: "9789510091036" },
    { id_book: 4, name: "Keskeneräisten tarujen kirja", author: "J.R.R. Tolkien", isbn: "9789510134290" },
    { id_book: 5, name: "Húrinin lasten tarina", author: "J.R.R. Tolkien", isbn: "9789510333365" }
];

//tietotyyppi typeof- funktiolla
console.log("Tietotyyppi:", typeof bookArray);

//taulukon sisältö
console.log("Koko taulukon sisältö:");
console.log(bookArray);

//taulukon ensimmäinen rivi
console.log("Ensimmäinen rivi:");
console.log(bookArray[0]);

//ensimmäisen kirjan nimi
console.log("Ensimmäisen kirjan nimi:", bookArray[0].name);

//rivit
console.log("Rivien määrä:", bookArray.length);

//kaikki kirjat
console.log("Kaikkien kirjojen nimet:");
bookArray.forEach(book => {
    console.log(book.name);
});
