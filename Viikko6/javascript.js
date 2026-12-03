const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Anna ensimmäinen luku: ", (luku1) => {
    rl.question("Anna toinen luku: ", (luku2) => {
        //merkkijonon muuttaminen numeroiksi
        const num1 = Number(luku1);
        const num2 = Number(luku2);

        if (num1 > num2) {
            console.log(`Suurempi luku on: ${num1}`);
        } else if (num2 > num1) {
            console.log(`Suurempi luku on: ${num2}`);
        } else {
            console.log("Luvut ovat yhtä suuret.");
        }

        rl.close();
    });
});
