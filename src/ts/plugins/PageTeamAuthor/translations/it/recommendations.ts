export default `
§ plugin.team_author.recommendations.lotOfLazy.title: Troppo poco codice: {count}
§ plugin.team_author.recommendations.lotOfLazy.description
Rivedere il contratto?

# Composizione:
- {list};

# Rispondi a queste domande:
- è un team lead, un architetto, un analista?
- questo è il suo progetto principale?
- ci sono dipendenze da lui?

# Perché non ha senso correggere
I costi complessivi per lo sviluppatore sono già superiori al profitto del suo lavoro.
Se riteniamo che non ci siano stati ostacoli oggettivi al suo lavoro, la persona o non vuole lavorare affatto, oppure lavora su due progetti contemporaneamente.
La chiusura del contratto e la sostituzione con un nuovo dipendente appare giustificata dal punto di vista delle statistiche complessive.

§ plugin.team_author.recommendations.manyLazy.title: Scrivono poco codice: {count}
§ plugin.team_author.recommendations.manyLazy.description
Occorre prenderli sotto controllo.

# Composizione:
- {list};

# Come viene fatta la selezione:
- nei campioni di prova un buon programmatore scrive codice per più dell'80% del tempo;
- in questo caso l'indicatore è compreso tra il 60% e l'80%;

# Come controllare:
- suddividere le attività in 1..2 giorni;
- chiedere lo stato ogni giorno;
- assicurarsi che le attività siano ben descritte e pronte per l'inizio dello sviluppo;
- organizzare il pair programming per verificare la velocità effettiva;

§ plugin.team_author.recommendations.oneTypeMans
riceve attività troppo monotone per tipo. Può esaurirsi.

# Perché è importante:
- se il dipendente si esaurisce, la sua velocità di lavoro diminuirà;
- rallenta la crescita professionale;
- aumenta la probabilità di dimissioni;

# Come viene fatta la selezione:
- per ogni commit si determina il tipo di attività;
- se più del 70% delle attività è dello stesso tipo, la persona fa sempre la stessa cosa;

§ plugin.team_author.recommendations.workToday.title: In servizio {count}
§ plugin.team_author.recommendations.workToday.description
sul progetto in questo momento.

# Composizione:
- {list};

# Perché proprio loro:
- giorni lavorativi superiori al 50%;
- hanno lavorato negli ultimi 30 giorni;

§ plugin.team_author.recommendations.dismissed.title: Se ne sono andati {count}
§ plugin.team_author.recommendations.dismissed.description
oppure hanno lavorato per un breve periodo.

# Composizione:
- {list};

# Perché proprio loro:
- lavoravano a un ritmo normale (evidentemente questo è il loro repository principale);
- nell'ultimo mese non c'è stato nemmeno un commit;
- le ferie di solito durano 14 giorni (la loro assenza non assomiglia a ferie);

§ plugin.team_author.recommendations.staff.title: Aiutano {count}
§ plugin.team_author.recommendations.staff.description
Persone di un'altra specializzazione che hanno eseguito qualche commit.

# Composizione:
- {list};

# Perché proprio loro:
- questo non è un progetto open-source;
- i giorni lavorativi sono meno del 15% del totale;
- modificano più o meno gli stessi file;

§ plugin.team_author.recommendations.projectType.openSource.title
Progetto aperto

§ plugin.team_author.recommendations.projectType.openSource.description
qui non si lavora cinque giorni a settimana.

Il progetto può anche essere chiuso, semplicemente questo ritmo di lavoro è tipico delle librerie aperte su GitHub.

# Metodo di valutazione:
- si prende la statistica di tutti gli sviluppatori attivi;
- si calcola il numero medio di giorni di lavoro e senza commit;
- nelle librerie open-source i giorni lavorativi di solito sono al massimo il 15..20%;

# Conseguenze
Per i progetti in cui il lavoro non è continuo, molti indicatori non hanno senso. Pertanto gli indicatori senza commit, di velocità e simili saranno nascosti.

Di regola, la valutazione di tali progetti si fa prima di iniziare lo sviluppo di una propria versione chiusa. Gli indicatori più interessanti in questo caso sono il costo probabile e il tempo complessivo di sviluppo.


§ plugin.team_author.recommendations.projectType.easy.title
Carico debole

§ plugin.team_author.recommendations.projectType.easy.description
troppi giorni senza commit.

Occorre capire perché il team non scrive codice.

# Metodo di valutazione:
- si prende la statistica di tutti gli sviluppatori attivi;
- si calcola il numero medio di giorni di lavoro e senza commit;
- il carico è considerato debole se la percentuale senza commit è compresa tra il 5% e il 20%;

# Possibili cause:
- di fatto non ci sono attività;
- le attività ci sono, ma si adattano bene all'architettura attuale;
- gli sviluppatori vengono distratti dalle riunioni;
- il team non lavora;

# Varianti di soluzione:
- discutere il problema con il team;
- ridurre la granularità delle attività, in modo che in un giorno si possano completare una o due attività;
- introdurre riunioni quotidiane per verificare l'avanzamento delle attività per stato;
- organizzare sessioni di pair programming per assicurarsi che lo sviluppatore possa lavorare più velocemente;

§ plugin.team_author.recommendations.manager.title
Definite le scadenze

§ plugin.team_author.recommendations.manager.description
Ogni attività deve avere una scadenza chiara.
 
Questo eviterà di protrarne l'esecuzione per diversi giorni o settimane.

# Quali indicatori conviene verificare:
- il numero di giorni per un'attività impiegati dal lavoratore;
- il numero di giorni di attesa del merge del PR (pagina delle statistiche sui PR);

§ plugin.team_author.recommendations.shorTalk.title
Tenete riunioni quotidiane

§ plugin.team_author.recommendations.shorTalk.description
aiutano a restare aggiornati sul progetto.
 
Non allungatele distraendovi su temi estranei.

# A quali domande deve rispondere il dipendente:
- cosa è stato fatto;
- cosa verrà fatto;
- ci sono problemi;

# Conviene interrompere il monologo se:
- iniziano a descrivere in dettaglio piccoli particolari irrilevanti;
- portano il dialogo lontano dal piano iniziale;

# Perché è importante:
Spesso il dipendente che non fa nulla cerca di evitare la risposta. Per questo racconta una quantità di dettagli inutili del proprio lavoro. Questo permette di addormentare l'attenzione dei partecipanti e allungare il tempo della risposta. Si crea l'impressione che sia occupato, anche se di fatto non c'è stato lavoro.

§ plugin.team_author.recommendations.ipr.title
Preparate un piano di formazione

§ plugin.team_author.recommendations.ipr.description
per ogni dipendente.

Il *piano individuale di formazione* è un elenco di obiettivi e attività che aiutano una persona a svilupparsi in un determinato ambito.

# Come redigere il piano:
- redigere una matrice delle competenze;
- individuare le competenze con meno conoscenze ed esperienza;
- scoprire quali di queste competenze interessano al dipendente;
- inventare 3..5 obiettivi nell'ambito di ciascuna di tali competenze per un anno e mezzo o un anno;
- ogni mese cercare di fare qualcosa per raggiungere un obiettivo;
- ogni mese ricordare il piano complessivo per raggiungere questi obiettivi;

# Serve un piano al responsabile?
Sì, anche il responsabile deve redigere un piano per sé. Se non c'è un responsabile superiore, deve verificare se stesso.

# Perché è importante:
- i dipendenti diventano più fedeli all'azienda;
- con gli stessi soldi si ottengono figure più qualificate;

§ plugin.team_author.recommendations.oneToOne.title
Tenete un 1-1 ogni mese

§ plugin.team_author.recommendations.oneToOne.description
aiuterà a individuare i problemi in una fase precoce.

Il *one-to-one* è un incontro personale regolare del responsabile con il collaboratore. In questi incontri di solito si discute tutto ciò che è importante per il dipendente, ciò che lo preoccupa e ciò che può condividere con il responsabile solo a quattr'occhi.

# Perché è importante:
- è facile capire chi tra i dipendenti è sovraccarico e chi ha tempo libero;
- si può prevenire l'esaurimento del dipendente;
- si può ottenere un feedback rapido sui processi che potreste non notare;
- si forma un rapporto di fiducia, i dipendenti diventano più fedeli all'azienda;
- aumentano la motivazione e il coinvolgimento dei dipendenti;

§ plugin.team_author.recommendations.club.title
Andate al bar

§ plugin.team_author.recommendations.club.description
una volta al mese o ogni due.

Aiuterà a costruire una comunicazione informale nel collettivo e a unire il team, anche se la conversazione sarà breve.

# Perché è importante:
- si può ottenere un feedback rapido sui processi che potreste non notare;
- si forma un rapporto di fiducia, i dipendenti diventano più fedeli all'azienda;
- aumenta il coinvolgimento dei dipendenti;
`;
