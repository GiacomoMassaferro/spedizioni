# esercizio 3

Un tracker di spedizioni usa codici numerici. Scrivi una funzione che riceve un codice (1, 2, 3) e restituisce "In elaborazione" per 1, "Spedito" per 2, "Consegnato" per 3. Se il codice non esiste, restituisce "Stato sconosciuto".

# ragionamento

- dichiaro variabile "code" e faccio inserire all'utente un valore da 1 a 3;
- dichiaro costante "answer" che sarà uguale al return della funzione getAnswer;
- funzione:
    - controllo che l'imput sia un numero, se non lo è lo rendo un numero;
    - controllo che l'imput non sia NaN;
    - con uno switch imposto:
        - caso 1: in elaborazione;
        - caso 2: spedito;
        - caso 3: consegnato;
        - default: stato sconosciuto.