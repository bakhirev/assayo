import recommendations from './recommendations';

export default `
§ plugin.team_month.sidebar: Per mesi
§ plugin.team_month.title: Calendario di lavoro sul progetto
§ plugin.team_month.filters.release: Release
§ plugin.team_month.filters.absence: Ferie e trasferimenti
§ plugin.team_month.filters.firstLastDays: Primo e ultimo giorno
§ plugin.team_month.filters.authors: Tutti i dipendenti
§ plugin.team_month.filters.types: Tutti i tipi
§ plugin.team_month.title: Calendario di lavoro sul progetto
§ plugin.team_month.travel: (ha cambiato località)
§ plugin.team_month.vacation.first: (va in ferie)
§ plugin.team_month.vacation.last: (è rientrato dalle ferie)
§ plugin.team_month.work.first: (primo giorno di lavoro)
§ plugin.team_month.work.last: (ultimo giorno di lavoro)
${recommendations}
`;
