# Advanced Project Management – Sito di studio

Sito per preparare l'esame di **Advanced Project Management**. È un unico file, `index.html`, con dentro HTML, CSS e JavaScript: non serve installare niente.

## Cosa contiene

- **144 schede** in 16 moduli, con **116 grafici** ridisegnati. I contenuti vengono dal libro di S. Protto (*Concetti e strumenti di Project Management*), dalle slide del corso (PM 1 – PM 11, PM 13 e PM 14, anche le slide fatte solo di immagini), dalla dispensa “Principi di organizzazione” e dalle indicazioni del docente su cosa studiare.
- **Conto alla rovescia** per i due appelli: **18 gennaio 2027** e **1 febbraio 2027**. Si vede nella Home e resta sempre in alto, con giorni, ore, minuti e secondi. Toccalo per passare da un appello all'altro.
- **Piano di studio**: calcola quante schede al giorno servono per finirle **una settimana prima** dell'appello scelto.
- **Quiz**: 268 domande prese dai questionari ufficiali. La simulazione d'esame estrae 40 domande a caso. La risposta giusta diventa **verde**, quella sbagliata **rossa**. Per ogni domanda c'è il link alla scheda da ripassare. Puoi anche fare l'allenamento per modulo e ripassare solo gli errori.
- **Orale**: 55 domande aperte con una traccia di risposta e i link alle schede.
- **Argomenti**: l'elenco completo degli argomenti del corso, con la scheda dove trovi ciascuno.
- **Info**: le fonti usate e l'errata corrige del libro.

I progressi (schede studiate, risultati dei quiz, errori) restano salvati solo nel browser che usi (localStorage). Il sito non usa account e non invia dati.

## Come aprirlo

- **Online**: dalla pagina GitHub Pages del repository.
- **Sul computer**: fai doppio clic su `index.html`. Funziona anche senza internet.

## Come pubblicarlo su GitHub Pages

1. Metti `index.html` nella cartella principale (root) del repository.
2. Su GitHub apri **Settings → Pages**.
3. In “Build and deployment” scegli **Deploy from a branch**, poi il branch `main` e la cartella `/ (root)`, e premi **Save**.
4. Dopo uno o due minuti il sito è online all'indirizzo `https://<utente>.github.io/<nome-repository>/`.

## Note

- Nel quiz le varianze dell'Earned Value seguono la convenzione delle slide (ΔC = V − S). Il libro usa i segni opposti: la scheda lo spiega.
- Le slide PM 12 (Non-qualità) non sono nella cartella del corso: il Modulo 12 si basa sul questionario ufficiale. Il Modulo 15-16 (team, comunicazione e grandi progetti) riassume temi del riepilogo del corso che non hanno slide.
