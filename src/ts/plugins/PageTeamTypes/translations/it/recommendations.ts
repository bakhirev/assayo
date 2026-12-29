export default `
§ plugin.team_types.recommendations.everyHasOne.title: Non firmano il tipo di attività
§ plugin.team_types.recommendations.everyHasOne.description: la maggior parte dei tipi di attività è svolta da una sola persona.
§ plugin.team_types.recommendations.oneMaintainer.title: Specializzazione stretta
§ plugin.team_types.recommendations.oneMaintainer.description
la maggior parte delle attività di un tipo è svolta dalle stesse persone.

# Tipi di attività:

§ plugin.team_types.recommendations.common
# Forse non è così

Occorre assicurarsi che gli altri dipendenti firmino correttamente i commit.

Passi che aiutano a farlo:
- configurare un controllo pre-commit per il commit message;
- spiegare al team che occorre indicare il tipo;
- verificare nei nuovi branch che i dipendenti seguano la regola;

# Se è davvero così

Avete configurato i controlli e vi siete assicurati che lo stesso dipendente svolga attività dello stesso tipo.

Perché è un male:
- le sue dimissioni fermerebbero un intero insieme di processi;
- diminuisce la competenza degli altri membri del team;
- è difficile capire a livello alto le sue modifiche;

Come correggerlo:
- distribuire in modo uniforme i diversi tipi di attività;
- cambiare l'area di lavoro (test, documentazione, errori) tra i dipendenti a ogni sprint;

§ plugin.team_types.recommendations.fewTypes.title
Questo è un prodotto locale

§ plugin.team_types.recommendations.fewTypes.description
per un cliente o un problema specifico.

# Quali segnali ha un prodotto «globale»:
- localizzazione;
- documentazione;
- grande volume di test;
- personalizzazione visiva;
- refactoring dei colli di bottiglia;
- e simili.

# Perché questo prodotto sembra «locale»:
- per ogni segnale «globale» ci sarà un prevalere del proprio tipo di attività;
- più segnali «globali» ci sono, maggiore è la probabilità di un prodotto «globale»;

In questo caso vediamo un numero ridotto di tipi e, di conseguenza, molto probabilmente ci sono lacune che impediscono di scalare facilmente il prodotto sul mercato mondiale e di venderlo in altri paesi.

# Forse non è così
Dai tipi di file possiamo ipotizzare il tipo di programma (sito, applicazione server, script DevOps e così via). Per un'applicazione frontend la nostra ipotesi sarà più corretta che per script DevOps, che possono essere solo un micro-modulo di inizializzazione.

§ plugin.team_types.recommendations.diff.title
Suddividete il tipo principale in sottotipi

§ plugin.team_types.recommendations.diff.description
per dettagliare gli errori.

Di regola, il tipo di attività con l'etichetta «correzione errori» è quello principale. Questo rende la statistica poco dettagliata.

*Se vi trovate in questa situazione*, potete suddividere questo tipo in sottotipi (ad esempio in base al luogo di rilevamento).

Consideriamo alcune varianti di sottotipi:
- fix_dev (errore individuato durante lo sviluppo);
- fix_test (errore individuato durante i test);
- fix (errore individuato in produzione);

§ plugin.team_types.recommendations.buddy.title
Accumulate piccole attività

§ plugin.team_types.recommendations.buddy.description
per i nuovi dipendenti.

# Se l'attività:
- non è importante;
- non è grande;
- non richiede un forte immersione nel contesto;
- riguarda più il refactoring che il nuovo codice;

# Mettetela in backlog con l'etichetta «per i principianti».

Quando arriverà un nuovo dipendente, potrete dargli subito un insieme di attività piccole e varie per tipo, per fargli conoscere il progetto.

Inoltre, se ci sarà un ristagno nel lavoro, potrete estrarre dal backlog una di queste piccole attività alla volta.
`;
