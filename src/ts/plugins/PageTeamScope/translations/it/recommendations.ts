export default `
§ plugin.team_scope.recommendations.parallelism.not.title
Nessun lavoro parallelo

§ plugin.team_scope.recommendations.parallelism.not.description
qualsiasi funzionalità in un dato momento è svolta da una sola persona.

# Metodo di calcolo:
- i giorni-persona si dividono per i giorni effettivi di ciascuna funzionalità;
- troviamo la media aritmetica;
- se il risultato è inferiore a 1.3 riteniamo che di solito non ci siano lavori paralleli nell'ambito della maggior parte delle funzionalità;

# Perché è un male:
- aumenta il bus factor;
- i dipendenti si sviluppano più lentamente;
- è difficile verificare in modo qualitativo il lavoro del dipendente;

# Perché è un bene:
- compaiono esperti molto immersi nel dominio e in grado di proporre soluzioni di qualità superiore;
- molto probabilmente non ci sono conflitti di merge;
- il progetto può svilupparsi molto rapidamente in parallelo in direzioni diverse;

§ plugin.team_scope.recommendations.parallelism.has.title
Parte dei lavori in parallelo

§ plugin.team_scope.recommendations.parallelism.has.description
A volte una funzionalità è svolta contemporaneamente da più persone.

# Metodo di calcolo:
- i giorni-persona si dividono per i giorni effettivi di ciascuna funzionalità;
- troviamo la media aritmetica;
- se il risultato è compreso tra 1.3 e 2.0 riteniamo che parte dei lavori nell'ambito di diverse funzionalità a volte sia svolta in parallelo;


§ plugin.team_scope.recommendations.parallelism.every.title
Lavori paralleli

§ plugin.team_scope.recommendations.parallelism.every.description
qualsiasi funzionalità in un dato momento è svolta da più persone

# Metodo di calcolo:
- i giorni-persona si dividono per i giorni effettivi di ciascuna funzionalità;
- troviamo la media aritmetica;
- se il risultato è superiore a due riteniamo che la maggior parte dei lavori nell'ambito di diverse funzionalità sia di solito svolta in parallelo;


§ plugin.team_scope.recommendations.money
in questa somma si può stimare il lavoro su questo progetto.

# Metodo di calcolo:
- i giorni-persona impiegati nello sviluppo vengono moltiplicati per lo stipendio individuale degli sviluppatori;

Per una somma più precisa si può modificare lo stipendio di ciascuno sviluppatore nella sezione «Impostazioni»

# È tanto o poco?
Per rispondere a questa domanda occorre rispondere alle seguenti:
- con questi soldi si può acquistare una soluzione già pronta?
- con questi soldi si può realizzare un prodotto migliore?

Se la risposta a entrambe le domande è «sì», forse lo sviluppo da zero non valeva i soldi spesi.
 
§ plugin.team_scope.recommendations.bus.everyHasOne.title
Bus factor = 1

§ plugin.team_scope.recommendations.bus.everyHasOne.description
Nella maggior parte delle funzionalità è immersa una sola persona.
Occorre ruotare le persone.

# Perché è un male:
- se i dipendenti se ne andranno, sarà difficile continuare il loro lavoro;
- è impossibile controllare la qualità del suo codice;

# Come viene fatta la selezione:
- più dell'80% dei commit in una funzionalità è eseguito da una sola persona;
- il progetto ha più del 60% di tali funzionalità;

§ plugin.team_scope.recommendations.bus.oneMaintainer
nella funzionalità è immersa una sola persona.

# Perché è un male:
- se se ne andrà, sarà difficile continuare lo sviluppo;
- diminuisce la qualità del code-review;
- è difficile parallelizzare lo sviluppo se necessario;

# Come viene fatta la selezione:
- più dell'80% dei commit nella funzionalità è stato eseguito da una sola persona;

§ plugin.team_scope.recommendations.types.process.title
Processi scadenti

§ plugin.team_scope.recommendations.types.process.description
La maggior parte delle funzionalità contiene un solo tipo di attività.

§ plugin.team_scope.recommendations.types.one
le funzionalità contengono un solo tipo di attività.

§ plugin.team_scope.recommendations.types.common
Forse gli sviluppatori firmano i commit in modo errato oppure il manager crea sempre lo stesso tipo di attività.

# Perché è importante:
- è impossibile trasferire il supporto a un altro team;
- è impossibile rilasciare una versione «in scatola»;
- forte dipendenza da sviluppatori specifici;
- grande numero di errori e bassa qualità del codice;
- probabile rallentamento dello sviluppo in futuro;

# In cosa consiste l'errore del manager:
- sguardo sul prodotto solo dal punto di vista di una «demo funzionante»;

# Cosa dovrebbe esserci:
- test;
- errori (individuati in base ai risultati dei test);
- refactoring (perché l'architettura può cambiare);
- documentazione;
- correzioni di stile (come risultato di un sondaggio su un focus group);

§ plugin.team_scope.recommendations.plan.title
Costruite un piano a lungo termine

§ plugin.team_scope.recommendations.plan.description
tenendo conto dell'architettura.

Inoltre questo piano deve basarsi subito sulle attività più difficili.

# Perché l'assenza di un piano è un male:
- i dipendenti realizzano la versione minima funzionante, senza prevedere punti di estensione. Dopo questo si scrive codice non scalabile che rallenta le funzionalità successive;

# In cosa consiste l'errore del manager:
- non ha mostrato come il prodotto si svilupperà in seguito e in quali punti ci sarà crescita;

# Come dovrebbe essere:
- si redige un piano globale di sviluppo del prodotto;
- si redige un piano globale di sviluppo dell'architettura (con gli sviluppatori e il DBA);
- a livello di schemi si discutono subito i punti che possono cambiare in modo significativo;

§ plugin.team_scope.recommendations.cost.title
Valutate gli investimenti nella funzionalità

§ plugin.team_scope.recommendations.cost.description
rispetto al profitto potenziale.

Le funzionalità che costano molto in sviluppo ma portano poco profitto forse conviene rinviarle o addirittura cancellarle. Questo renderà il progetto più riuscito dal punto di vista commerciale.
`;
