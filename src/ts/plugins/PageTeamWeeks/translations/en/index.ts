import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: By weeks
§ plugin.team_weeks.title: Statistics by weeks
§ plugin.team_weeks.numberTasks: Number of tasks
§ plugin.team_weeks.people: Number of employees
§ plugin.team_weeks.line: Line changes
§ plugin.team_weeks.lossesDetails: Who did not commit
§ plugin.team_weeks.add: added
§ plugin.team_weeks.change: changed
§ plugin.team_weeks.remove: removed
§ plugin.team_weeks.hasCommits: had commits
§ plugin.team_weeks.hasNotCommits: had no commits
§ plugin.team_weeks.last.title: Statistics for the selected week
§ plugin.team_weeks.last.titleDefault: Last week
§ plugin.team_weeks.last.tasks.title: Number of tasks per week
§ plugin.team_weeks.last.tasks.statusUp: Above average
§ plugin.team_weeks.last.tasks.statusMiddle: Within the average
§ plugin.team_weeks.last.tasks.statusDown: Below average
§ plugin.team_weeks.last.tasks.thisWeek: current
§ plugin.team_weeks.last.tasks.prevWeek: previous
§ plugin.team_weeks.last.tasks.lastMonth: on average
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Changed lines of code
§ plugin.team_weeks.last.changes.description: Added, changed and removed lines
§ plugin.team_weeks.last.changes.scoring: Value for the previous week / Average value for the previous month
§ plugin.team_weeks.last.author.title: Number of tasks by employees
§ plugin.team_weeks.last.days.title: Number of days without commits
§ plugin.team_weeks.last.best.title: Most tasks this week
§ plugin.team_weeks.last.quiet.title: Quiet week
§ plugin.team_weeks.last.quiet.description: Fewest tasks this week
§ plugin.team_weeks.last.vsPrev: versus the previous week
${recommendations}
`;
