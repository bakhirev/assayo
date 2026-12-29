import recommendations from './recommendations';

export default `
§ plugin.team_types.sidebar: Tipi di attività
§ plugin.team_types.title: Statistiche per tipo di attività
§ plugin.team_types.description: Il *contributo personale* è conteggiato in base al numero di commit, non al volume di righe o file modificati. Pertanto è opportuno consultare anche la sezione «Analisi dei file» per valutare l'entità delle modifiche.
§ plugin.team_types.type: Tipo di lavoro
§ plugin.team_types.unknown: sconosciuto
§ plugin.team_types.tasks: Attività
§ plugin.team_types.tasksSmall: attività
§ plugin.team_types.days: Giorni
§ plugin.team_types.daysSmall: giorni
§ plugin.team_types.authorsDays: Giorni-persona
§ plugin.team_types.commits: Commit
§ plugin.team_types.authors: Contributo personale
${recommendations}
`;