console.log("main.js caricato");

let code = prompt("inserisci il codice di stato della spedizione");
const answer = getAnswer(code);
console.log("Stato spedizione:", answer);

function getAnswer(code) {
    if (typeof (code) !== "number") {
        code = Number(code);
    }
    if (isNaN(code)) {
        return "errore";
    }
    switch (code) {
        case 1: return "In lavorazione";
        case 2: return "spedito";
        case 3: return "Consegnato";
        default: return "Stato sconosciuto";
    }
}