import recommendations from './recommendations';

export default `
§ plugin.team_scope.sidebar: Funzionalità
§ plugin.team_scope.title: Statistiche delle funzionalità
§ plugin.team_scope.scope: Funzionalità
§ plugin.team_scope.unknown: (la funzionalità non è etichettata)
§ plugin.team_scope.days: Giorni lavorativi
§ plugin.team_scope.authorsDays: Giorni-persona
§ plugin.team_scope.tasks: Attività
§ plugin.team_scope.lastCommit: Ultimo commit
§ plugin.team_scope.commits: Commit
§ plugin.team_scope.authors: Contributo personale
§ plugin.team_scope.cost: Costo
§ plugin.team_scope.details.cards: Informazioni generali sulla funzionalità
§ plugin.team_scope.details.charts: Chi ha contribuito
§ plugin.team_scope.details.tasks: Elenco delle attività nell'ambito delle quali sono state apportate modifiche
§ plugin.team_scope.details.commits: Elenco dei commit corrispondenti ai filtri di ricerca
§ plugin.team_scope.cards.firstCommit: primo commit
§ plugin.team_scope.cards.lastCommit: ultimo commit
§ plugin.team_scope.cards.totalDays.title: durata totale del lavoro
§ plugin.team_scope.cards.totalDays.description: Tempo totale di sviluppo dal primo all'ultimo commit.
§ plugin.team_scope.cards.totalDaysWorked.title: giorni effettivamente lavorati
§ plugin.team_scope.cards.totalDaysWorked.description: Giorni in cui sono stati eseguiti i commit trovati.
§ plugin.team_scope.cards.totalCommits.title: commit trovati
§ plugin.team_scope.cards.totalCommits.description: Commit che corrispondono al filtro di ricerca indicato sopra. I calcoli successivi si basano su di essi.
§ plugin.team_scope.cards.totalTasks.title: attività interessate
§ plugin.team_scope.cards.totalTasks.description: ID attività univoci trovati nei commit message.
§ plugin.team_scope.cards.authorsDays.title: giorni-persona
§ plugin.team_scope.cards.authorsDays.description: Unità di tempo di lavoro pari a un giorno di lavoro di un dipendente.
§ plugin.team_scope.cards.cost.title: costo stimato
§ plugin.team_scope.cards.cost.description: I giorni-persona impiegati vengono moltiplicati per lo stipendio medio.
§ plugin.team_scope.chart.commits.title: Chi ha eseguito commit
§ plugin.team_scope.chart.tasks.title: Chi ha svolto attività
§ plugin.team_scope.chart.types.title: Tipi di commit
§ plugin.team_scope.chart.companies.title: Aziende per conto delle quali sono stati eseguiti commit
§ plugin.team_scope.calculator.title: Calcolatore di stima della funzionalità
§ plugin.team_scope.calculator.description: Filtra i commit necessari tramite la ricerca. Il modulo di statistica li raggrupperà in una funzionalità e ne mostrerà i dati.
§ plugin.team_scope.tasks.task: Attività
§ plugin.team_scope.tasks.types: Tipi
§ plugin.team_scope.tasks.description: Descrizione
§ plugin.team_scope.commits.author: Dipendente
§ plugin.team_scope.commits.message: Commit message
${recommendations}
`;