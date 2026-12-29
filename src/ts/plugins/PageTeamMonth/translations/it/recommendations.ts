export default `
§ plugin.team_month.recommendations.firstCommit.description
ha eseguito il primo commit

Giorno della settimana: {day}

§ plugin.team_month.recommendations.lastCommit.description
ha eseguito l'ultimo commit

Giorno della settimana: {day}

§ plugin.team_month.recommendations.common.title: {days} giorni
§ plugin.team_month.recommendations.allDays.description: dal primo all'ultimo commit (compresi fine settimana e festività).
§ plugin.team_month.recommendations.lossesDays.description: senza commit, anche tenendo conto di fine settimana, ferie e festività nazionali.
§ plugin.team_month.recommendations.weekendDays.description
di lavoro nel fine settimana

# Perché è un male:
- il cliente paga il doppio per il lavoro in un giorno di riposo;
- i dipendenti si esauriscono più in fretta;

§ plugin.team_month.recommendations.regularWeekendWord.title: Straordinari regolari
§ plugin.team_month.recommendations.sometimeWeekendWord.title: Ci sono straordinari
§ plugin.team_month.recommendations.weekendWord.description
Probabilmente conviene cambiare project manager, analista e architetto.

# Perché è un male:
- il cliente paga il doppio per il lavoro in un giorno di riposo;
- la qualità del prodotto, di regola, risulta bassa;
- una parte dei dipendenti se ne va;
- per la fretta compaiono nuovi errori;

# Molto probabilmente:
- le scadenze sono state valutate male all'inizio;
- manca il capitolato tecnico;
- analisi debole;
- architettura debole (l'architetto non è stato assunto e il team è composto da sviluppatori middle);
- prima si è iniziato a scrivere codice, poi a progettare;
- non ci sono processi adeguati per capire gli errori;

§ plugin.team_month.recommendations.neverWeekendWord.title: Di solito senza straordinari
§ plugin.team_month.recommendations.neverWeekendWord.description
Ma a volte capitano.

# Perché è un male:
- il cliente paga il doppio per il lavoro in un giorno di riposo;
- i dipendenti si esauriscono più in fretta;
`;
