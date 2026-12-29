import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: Per settimane
§ plugin.team_weeks.title: Statistiche per settimane
§ plugin.team_weeks.numberTasks: Numero di attività
§ plugin.team_weeks.people: Numero di dipendenti
§ plugin.team_weeks.line: Modifiche delle righe
§ plugin.team_weeks.lossesDetails: Chi non ha eseguito commit
§ plugin.team_weeks.add: aggiunte
§ plugin.team_weeks.change: modificate
§ plugin.team_weeks.remove: rimosse
§ plugin.team_weeks.hasCommits: c'erano commit
§ plugin.team_weeks.hasNotCommits: non c'erano commit
§ plugin.team_weeks.last.title: Statistiche della settimana selezionata
§ plugin.team_weeks.last.titleDefault: Settimana scorsa
§ plugin.team_weeks.last.tasks.title: Numero di attività per settimana
§ plugin.team_weeks.last.tasks.statusUp: Sopra la media
§ plugin.team_weeks.last.tasks.statusMiddle: Nella media
§ plugin.team_weeks.last.tasks.statusDown: Sotto la media
§ plugin.team_weeks.last.tasks.thisWeek: attuale
§ plugin.team_weeks.last.tasks.prevWeek: precedente
§ plugin.team_weeks.last.tasks.lastMonth: in media
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Righe di codice modificate
§ plugin.team_weeks.last.changes.description: Righe aggiunte, modificate e rimosse
§ plugin.team_weeks.last.changes.scoring: Valore della settimana precedente / Valore medio del mese precedente
§ plugin.team_weeks.last.author.title: Numero di attività per dipendenti
§ plugin.team_weeks.last.days.title: Numero di giorni senza commit
§ plugin.team_weeks.last.best.title: Maggior numero di attività questa settimana
§ plugin.team_weeks.last.quiet.title: Settimana tranquilla
§ plugin.team_weeks.last.quiet.description: Minor numero di attività questa settimana
§ plugin.team_weeks.last.vsPrev: rispetto alla settimana precedente
${recommendations}
`;
