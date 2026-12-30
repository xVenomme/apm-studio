# Advanced Project Management – Sito di studio

Sito per preparare l'esame di **Advanced Project Management**. Tutto il sito è in `index.html` (HTML, CSS e JavaScript): non serve installare niente. Gli altri file (`manifest.webmanifest`, `sw.js`, `icons/`) servono solo per usarlo senza rete e per metterlo sulla schermata Home del telefono.

## Cosa contiene

- **144 schede** in 16 moduli, con **119 grafici** ridisegnati. I contenuti vengono dal libro di S. Protto (*Concetti e strumenti di Project Management*), dalle slide del corso (PM 1 – PM 11, PM 13 e PM 14, anche le slide fatte solo di immagini), dalla dispensa “Principi di organizzazione” e dalle indicazioni del docente su cosa studiare.
- **Conto alla rovescia** per i due appelli: **18 gennaio 2027** e **1 febbraio 2027**. Si vede nella Home e resta sempre in alto, con giorni, ore, minuti e secondi. Toccalo per passare da un appello all'altro.
- **Piano di studio**: calcola quante schede al giorno servono per finirle **una settimana prima** dell'appello scelto. Mostra il calendario giorno per giorno, con i giorni di riposo che scegli tu, e nella Home la lista “Cosa fare oggi”.
- **Quiz**: 268 domande prese dai questionari ufficiali. La simulazione d'esame estrae 40 domande a caso, con le correzioni alla fine (o subito, se preferisci). La risposta giusta diventa **verde**, quella sbagliata **rossa**. Per ogni domanda c'è il link alla scheda da ripassare. Puoi anche allenarti per modulo, sulle sole schede studiate, sulle domande mai viste e sugli errori (escono dalla lista dopo 2 risposte giuste di fila). Un quiz lasciato a metà si può riprendere.
- **Ripasso veloce**: 127 flashcard con ripetizione distribuita, i moduli “in breve”, 41 formule, 42 coppie da non confondere, 97 sigle, le tue schede con la stella e i tuoi appunti.
- **Esercizi**: 13 tipi (Earned Value, reticoli, PERT, crashing, rischio, costo orario, contratti, Function Point, COCOMO…) con numeri sempre diversi e soluzione passo per passo.
- **Orale**: 55 domande aperte con una traccia di risposta e i link alle schede.
- **Argomenti**: l'elenco completo degli argomenti del corso, con la scheda dove trovi ciascuno.
- **Info**: le fonti usate e l'errata corrige del libro.

I progressi restano salvati solo nel browser che usi (localStorage). Da **Info → I tuoi dati** li puoi copiare su un altro dispositivo. Il sito non usa account e non invia dati.

## Come aprirlo

- **Online**: dalla pagina GitHub Pages del repository.
- **Sul computer**: fai doppio clic su `index.html`. Funziona anche senza internet.

## Come pubblicarlo su GitHub Pages

1. Metti tutti i file nella cartella principale (root) del repository.
2. Su GitHub apri **Settings → Pages**.
3. In “Build and deployment” scegli **Deploy from a branch**, poi il branch `main` e la cartella `/ (root)`, e premi **Save**.
4. Dopo uno o due minuti il sito è online all'indirizzo `https://<utente>.github.io/<nome-repository>/`.

## Cosa è del prof e cosa no

- **Del prof**: le 268 domande dei quiz con le opzioni, le risposte giuste di 248 domande e 88 spiegazioni.
- **Scritti per il sito, a partire dalle schede**: le risposte alle 20 domande di ripasso (il file del prof è senza soluzioni), le altre 180 spiegazioni, le domande orali, le flashcard, le tabelle di ripasso e gli esercizi.

## Note

- Nel quiz le varianze dell'Earned Value seguono la convenzione delle slide (ΔC = V − S). Il libro usa i segni opposti: la scheda lo spiega.
- Le slide PM 12 (Non-qualità) non sono nella cartella del corso: il Modulo 12 si basa sul questionario ufficiale. Il Modulo 15-16 (team, comunicazione e grandi progetti) riassume temi del riepilogo del corso che non hanno slide.
