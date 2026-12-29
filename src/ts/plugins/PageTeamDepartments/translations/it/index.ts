export default `
§ plugin.team_departments.sidebar: Reparti
§ plugin.team_departments.employmentsChart.title: Dimensioni attuali dei team
§ plugin.team_departments.employmentsChart.item: team
§ plugin.team_departments.employmentsChart.less1: un dipendente
§ plugin.team_departments.employmentsChart.less2: due dipendenti
§ plugin.team_departments.employmentsChart.less3: tre dipendenti
§ plugin.team_departments.employmentsChart.less6: fino a sei dipendenti
§ plugin.team_departments.employmentsChart.less9: fino a nove dipendenti
§ plugin.team_departments.employmentsChart.less12: fino a 12 dipendenti
§ plugin.team_departments.employmentsChart.less15: fino a 15 dipendenti
§ plugin.team_departments.employmentsChart.more: più di 15
§ plugin.team_departments.daysChart.title: Durata del progetto
§ plugin.team_departments.daysChart.item: progetti
§ plugin.team_departments.title: Elenco dei progetti
§ plugin.team_departments.status: Stato
§ plugin.team_departments.active.yes: Sviluppo in corso
§ plugin.team_departments.active.no: Nessuna nuova attività
§ plugin.team_departments.author.work: in servizio
§ plugin.team_departments.author.dismissed: cessato
§ plugin.team_departments.author.staff: assistente
§ plugin.team_departments.code: Codice
§ plugin.team_departments.from: Primo commit
§ plugin.team_departments.to: Ultimo
§ plugin.team_departments.authors: persone
§ plugin.team_departments.tasks: attività
§ plugin.team_departments.totalDays: Durata
§ plugin.team_departments.totalAuthors: Dipendenti
§ plugin.team_departments.totalTasks: Attività
§ plugin.team_departments.employments.author: Dipendente
§ plugin.team_departments.employments.worked: lavoro
§ plugin.team_departments.employments.losses: giorni senza commit
§ plugin.team_departments.employments.totalDays: Giorni nel reparto
§ plugin.team_departments.employments.totalTasks: Attività completate
§ plugin.team_departments.banner.title: informazioni dettagliate sul reparto
§ plugin.team_departments.details.title: Dati effettivi del reparto
§ plugin.team_departments.details.totalDays: durata del lavoro
§ plugin.team_departments.details.moneyInMonth: costo di sviluppo al mese
§ plugin.team_departments.details.moneyAll: costo di sviluppo nel tempo
§ plugin.team_departments.details.mainLocation: località principale
§ plugin.team_departments.details.activeAuthors.title: in servizio / cessato
§ plugin.team_departments.details.activeAuthors.description: Se un dipendente non ha eseguito nemmeno un commit nell'arco di un mese, è considerato cessato. Lo stato è mostrato per i dipendenti indipendentemente da questo reparto: possono lavorare in qualsiasi reparto o aver lasciato completamente l'azienda.
§ plugin.team_departments.details.linesInTask.title: righe di codice per attività
§ plugin.team_departments.details.linesInTask.description: Numero medio ponderato di righe di codice per attività. Aiuta a stimare la granularità delle attività.
§ plugin.team_departments.details.totalTasks.title: attività erano in lavorazione
§ plugin.team_departments.details.totalTasks.description: Viene conteggiata qualsiasi menzione di un ID attività univoco. L'attività potrebbe non essere stata chiusa nel tracker delle attività.
§ plugin.team_departments.months.title: Numero possibile di dipendenti nel reparto
§ plugin.team_departments.months.description: Il tracker delle attività assegna ID attività sequenziali. Conoscendo l'ID attività massimo all'inizio e alla fine del mese, possiamo ricavare il numero di *nuove attività*. Il numero di attività *corrette* questo mese è visibile nei log. Anche chi le ha corrette (*ha lavorato*) è visibile. Il numero di attività corrette in seguito (*backlog*) viene calcolato dai log dei mesi successivi. Estrapoliamo la produttività dei programmatori visibili al numero totale di attività per stimare quanti *programmatori in totale* dovrebbero esserci nel reparto. In base al numero di «programmatori», stimiamo il numero di ingegneri QA, analisti e manager.
§ plugin.team_departments.months.newTaskInMonth: Nuove attività
§ plugin.team_departments.months.tasksFixedThisGroup: Corrette
§ plugin.team_departments.months.tasksInBacklog: Backlog
§ plugin.team_departments.months.programmistInThisGroup: Hanno lavorato
§ plugin.team_departments.months.allProgrammistInDepartment: Dovrebbero lavorare
§ plugin.team_departments.months.allUsersInDepartment: Organico totale
§ plugin.team_departments.forecasting.title: Previsione del costo totale
§ plugin.team_departments.forecasting.moneyInMonth.title: costi del reparto al mese
§ plugin.team_departments.forecasting.moneyInMonth.description: Moltiplicare il numero di tutti i dipendenti potenziali (sviluppo, QA, analisi, management) dell'ultimo mese per lo stipendio medio.
§ plugin.team_departments.forecasting.moneyAll.title: costi del reparto nel tempo
§ plugin.team_departments.forecasting.moneyAll.description: Moltiplicare il numero di tutti i dipendenti potenziali (sviluppo, QA, analisi, management) per ogni mese per lo stipendio medio.
`;