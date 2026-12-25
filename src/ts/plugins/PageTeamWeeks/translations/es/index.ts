import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: Por semanas
§ plugin.team_weeks.title: Estadísticas por semanas
§ plugin.team_weeks.numberTasks: Número de tareas
§ plugin.team_weeks.people: Número de empleados
§ plugin.team_weeks.line: Cambio de líneas
§ plugin.team_weeks.lossesDetails: Quién no hizo commit
§ plugin.team_weeks.add: añadido
§ plugin.team_weeks.change: modificado
§ plugin.team_weeks.remove: eliminado
§ plugin.team_weeks.hasCommits: hubo commits
§ plugin.team_weeks.hasNotCommits: no hubo commits
§ plugin.team_weeks.last.title: Estadísticas de la semana seleccionada
§ plugin.team_weeks.last.titleDefault: Última semana
§ plugin.team_weeks.last.tasks.title: Número de tareas por semana
§ plugin.team_weeks.last.tasks.statusUp: Por encima de la media
§ plugin.team_weeks.last.tasks.statusMiddle: Dentro de la media
§ plugin.team_weeks.last.tasks.statusDown: Por debajo de la media
§ plugin.team_weeks.last.tasks.thisWeek: actual
§ plugin.team_weeks.last.tasks.prevWeek: anterior
§ plugin.team_weeks.last.tasks.lastMonth: de media
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Líneas de código modificadas
§ plugin.team_weeks.last.changes.description: Líneas añadidas, modificadas y eliminadas
§ plugin.team_weeks.last.changes.scoring: Valor de la semana anterior / Valor medio del mes anterior
§ plugin.team_weeks.last.author.title: Número de tareas por empleados
§ plugin.team_weeks.last.days.title: Número de días sin commits
§ plugin.team_weeks.last.best.title: Más tareas de la semana
§ plugin.team_weeks.last.quiet.title: Semana tranquila
§ plugin.team_weeks.last.quiet.description: Menos tareas esta semana
§ plugin.team_weeks.last.vsPrev: respecto a la semana anterior
${recommendations}
`;
