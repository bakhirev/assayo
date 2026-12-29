export default `
§ plugin.person_week.recommendations.lazyDays.down.title: Meno assenze
§ plugin.person_week.recommendations.lazyDays.down.description: nelle ultime tre settimane questo indicatore è diminuito
§ plugin.person_week.recommendations.lazyDays.up.title: Più assenze
§ plugin.person_week.recommendations.lazyDays.up.description: non ci sono attività oppure serve un controllo più stretto
§ plugin.person_week.recommendations.notWork.title: Lavora in modo costantemente insufficiente
§ plugin.person_week.recommendations.notWork.description: perché ogni settimana scrive codice per meno del 100% del tempo
§ plugin.person_week.recommendations.upWork.title: Fa straordinari in modo costante
§ plugin.person_week.recommendations.upWork.description: perché ogni settimana scrive codice nei giorni di riposo
§ plugin.person_week.recommendations.task.up.title: La produttività aumenta
§ plugin.person_week.recommendations.task.up.description
oppure le attività sono diventate troppo piccole.
 
È necessario verificarlo. Se la granularità è la stessa, consolidare il risultato.
§ plugin.person_week.recommendations.task.down.title: La produttività diminuisce
§ plugin.person_week.recommendations.task.down.description
oppure le attività vengono suddivise peggio. È necessario verificarlo. Se la granularità è la stessa, metterlo sotto controllo.

# Metodo di valutazione:
- il numero di attività al giorno su cui si lavora è diminuito in modo costante nelle ultime tre settimane.

# Errori possibili:
- le attività possono essere state più difficili di quanto sembrassero;
- le attività possono aver comportato un grande volume di lavoro (verificare se il numero di modifiche diminuisce nello stesso periodo)
`;
