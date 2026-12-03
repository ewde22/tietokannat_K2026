const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Anna tarkistettava sana: ", (sana) => {
    //kirjaimet pieniksi
    const muokattuSana = sana.toLowerCase();
    
    //sana käännetään ympäri
    const kaannettySana = muokattuSana.split('').reverse().join('');

    if (muokattuSana === kaannettySana) {
        console.log(`Sana "${sana}" on palindromi.`);
    } else {
        console.log(`Sana "${sana}" ei ole palindromi.`);
    }

    rl.close();
});
