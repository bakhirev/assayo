import recommendations from './recommendations';

export default `
§ plugin.team_author.sidebar: Dipendenti
§ plugin.team_author.statusChart.title: Stato attuale
§ plugin.team_author.daysChart.title: Tempo lavorato
§ plugin.team_author.daysChart.item: giorni
§ plugin.team_author.days.half: sei mesi
§ plugin.team_author.days.one: un anno
§ plugin.team_author.days.15: un anno e mezzo
§ plugin.team_author.days.two: due anni
§ plugin.team_author.days.more: più di due anni
§ plugin.team_author.title: Dettagli
§ plugin.team_author.description1: *Parte delle statistiche* (velocità di lavoro, costi, ecc.) *per i dipendenti di tipo «Assistente» non viene conteggiata*, poiché si tratta di un ruolo episodico nel progetto. Si presume che non influiscano sul progetto e che le loro modifiche possano essere trascurate nel contesto del volume complessivo di lavoro.
§ plugin.team_author.author: Dipendente
§ plugin.team_author.status: Stato
§ plugin.team_author.company: Azienda
§ plugin.team_author.firstCommit: Primo commit
§ plugin.team_author.lastCommit: Ultimo
§ plugin.team_author.daysAll: Giorni totali
§ plugin.team_author.types: Tipo
§ plugin.team_author.commits: Commit
§ plugin.team_author.commitsSmall: commit
§ plugin.team_author.tasks: Attività
§ plugin.team_author.workedLosses: Giorni con e senza commit
§ plugin.team_author.worked: lavoro
§ plugin.team_author.losses: giorni senza commit
§ plugin.team_author.daysForTask: Giorni per attività
§ plugin.team_author.scopes: Funzionalità
§ plugin.team_author.moneyAll: Ricevuto
§ plugin.team_author.moneyWorked: Lavorato
§ plugin.team_author.moneyLosses: Sovrapagamento
§ plugin.team_author.type.work: in servizio
§ plugin.team_author.type.dismissed: cessato
§ plugin.team_author.type.staff: assistente
§ plugin.team_author.absence.title: Calendario ferie
§ plugin.team_author.absence.vacation: Ferie
§ plugin.team_author.absence.transfer: Trasferimento in un altro reparto
§ plugin.team_author.absence.duration: Durata
${recommendations}
`;
