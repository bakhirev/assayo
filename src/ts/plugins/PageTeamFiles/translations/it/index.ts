export default `
§ plugin.team_files.sidebar.files: File
§ plugin.team_files.sidebar.removedFiles: File eliminati
§ plugin.team_files.title: Albero del progetto tenendo conto dei filtri selezionati
§ plugin.team_files.filters.commits: Numero di commit
§ plugin.team_files.filters.help: Il numero minimo di commit che un dipendente ha eseguito in un file
§ plugin.team_files.description.features: La tabella mostra le *«aree di responsabilità»* e il *«tempo di lavoro»* dedicati ai diversi componenti del sistema.
§ plugin.team_files.description.cost1: Nella colonna *«Costo»* viene stimato un prezzo ipotetico di ciascun componente come prodotto autonomo (il numero di giorni con modifiche viene moltiplicato per la tariffa media di un giorno lavorativo). La somma dei componenti non coincide con il costo totale del progetto, perché lo sforzo per ciascuna parte viene calcolato separatamente. Il sistema arrotonda il tempo a favore del dipendente: anche se una modifica ha richiesto solo 2 minuti, viene conteggiata come un giorno lavorativo intero.
§ plugin.team_files.description.cost2
Lo scopo di questa colonna è rispondere a due domande:
- Quanto avremmo risparmiato se avessimo usato una soluzione di mercato già pronta?
- A quale prezzo si potrebbe «vendere in modo ragionevole» un componente del sistema se fosse estratto in un modulo separato per raggiungere il pareggio?
§ plugin.team_files.table.lines: Righe
§ plugin.team_files.table.tasks: Attività
§ plugin.team_files.table.days: Giorni
§ plugin.team_files.table.workedDays: Giorni-persona
§ plugin.team_files.table.money: Costo
§ plugin.team_files.table.add: Chi ha aggiunto
§ plugin.team_files.table.change: Chi ha modificato
§ plugin.team_files.table.remove: Chi ha eliminato
§ plugin.team_files.table.chart.line: righe
§ plugin.team_files.table.chart.linesAdded: aggiunte
§ plugin.team_files.table.chart.linesChanged: modificate
§ plugin.team_files.table.chart.linesRemoved: eliminate
`;
