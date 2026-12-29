export default `
§ plugin.team_weeks.recommendations.lazyDays.down.title: Meno assenze
§ plugin.team_weeks.recommendations.lazyDays.down.description: questo indicatore è diminuito nelle ultime tre settimane
§ plugin.team_weeks.recommendations.lazyDays.up.title: Più assenze
§ plugin.team_weeks.recommendations.lazyDays.up.description: non ci sono attività, oppure è necessario un controllo più stretto
§ plugin.team_weeks.recommendations.notWork.title: Lavora in modo costantemente insufficiente
§ plugin.team_weeks.recommendations.notWork.description: perché ogni settimana il codice viene scritto per meno del 100% del tempo
§ plugin.team_weeks.recommendations.upWork.title: Fa straordinari in modo costante
§ plugin.team_weeks.recommendations.upWork.description: perché ogni settimana il codice viene scritto nel fine settimana
§ plugin.team_weeks.recommendations.task.up.title: La produttività aumenta
§ plugin.team_weeks.recommendations.task.up.description
oppure le attività sono diventate troppo piccole.
 
È necessario verificarlo. Se la granularità è la stessa, consolidare il risultato.
§ plugin.team_weeks.recommendations.task.lazyMaintainer.description: un leader costante per assenza di commit.
§ plugin.team_weeks.recommendations.task.down.title: La produttività diminuisce
§ plugin.team_weeks.recommendations.task.down.description
oppure le attività sono suddivise meno bene. È necessario verificarlo. Se la granularità è la stessa, metterlo sotto controllo.

# Metodo di valutazione:
- il numero di attività al giorno su cui si lavora è diminuito in modo costante nelle ultime tre settimane.

# Errori possibili:
- le attività possono essere state più difficili di quanto sembrassero;
- le attività possono aver comportato un grande volume di lavoro (verificare se il numero di modifiche diminuisce nello stesso periodo)
`;
