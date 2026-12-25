import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: Nach Wochen
§ plugin.team_weeks.title: Statistik nach Wochen
§ plugin.team_weeks.numberTasks: Anzahl der Aufgaben
§ plugin.team_weeks.people: Anzahl der Mitarbeiter
§ plugin.team_weeks.line: Änderung der Zeilen
§ plugin.team_weeks.lossesDetails: Wer keinen commit gemacht hat
§ plugin.team_weeks.add: hinzugefügt
§ plugin.team_weeks.change: geändert
§ plugin.team_weeks.remove: entfernt
§ plugin.team_weeks.hasCommits: es gab commits
§ plugin.team_weeks.hasNotCommits: es gab keine commits
§ plugin.team_weeks.last.title: Statistik für die ausgewählte Woche
§ plugin.team_weeks.last.titleDefault: Letzte Woche
§ plugin.team_weeks.last.tasks.title: Anzahl der Aufgaben pro Woche
§ plugin.team_weeks.last.tasks.statusUp: Über dem Durchschnitt
§ plugin.team_weeks.last.tasks.statusMiddle: Im Rahmen des Durchschnitts
§ plugin.team_weeks.last.tasks.statusDown: Unter dem Durchschnitt
§ plugin.team_weeks.last.tasks.thisWeek: aktuelle
§ plugin.team_weeks.last.tasks.prevWeek: vorherige
§ plugin.team_weeks.last.tasks.lastMonth: im Durchschnitt
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Geänderte Codezeilen
§ plugin.team_weeks.last.changes.description: Hinzugefügte, geänderte und entfernte Zeilen
§ plugin.team_weeks.last.changes.scoring: Wert der Vorwoche / Durchschnittswert des Vormonats
§ plugin.team_weeks.last.author.title: Anzahl der Aufgaben nach Mitarbeitern
§ plugin.team_weeks.last.days.title: Anzahl der Tage ohne commits
§ plugin.team_weeks.last.best.title: Die meisten Aufgaben in der Woche
§ plugin.team_weeks.last.quiet.title: Ruhige Woche
§ plugin.team_weeks.last.quiet.description: Die wenigsten Aufgaben in dieser Woche
§ plugin.team_weeks.last.vsPrev: gegenüber der Vorwoche
${recommendations}
`;
