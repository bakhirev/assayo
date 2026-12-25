import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: לפי שבועות
§ plugin.team_weeks.title: סטטיסטיקה לפי שבועות
§ plugin.team_weeks.numberTasks: מספר המשימות
§ plugin.team_weeks.people: מספר העובדים
§ plugin.team_weeks.line: שינוי שורות
§ plugin.team_weeks.lossesDetails: מי לא ביצע commit
§ plugin.team_weeks.add: נוסף
§ plugin.team_weeks.change: שונה
§ plugin.team_weeks.remove: הוסר
§ plugin.team_weeks.hasCommits: היו commits
§ plugin.team_weeks.hasNotCommits: לא היו commits
§ plugin.team_weeks.last.title: סטטיסטיקה לשבוע שנבחר
§ plugin.team_weeks.last.titleDefault: השבוע האחרון
§ plugin.team_weeks.last.tasks.title: מספר המשימות בשבוע
§ plugin.team_weeks.last.tasks.statusUp: מעל הממוצע
§ plugin.team_weeks.last.tasks.statusMiddle: בטווח הממוצע
§ plugin.team_weeks.last.tasks.statusDown: מתחת לממוצע
§ plugin.team_weeks.last.tasks.thisWeek: נוכחי
§ plugin.team_weeks.last.tasks.prevWeek: קודם
§ plugin.team_weeks.last.tasks.lastMonth: בממוצע
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: שורות קוד ששונו
§ plugin.team_weeks.last.changes.description: שורות שנוספו, שונו והוסרו
§ plugin.team_weeks.last.changes.scoring: ערך לשבוע הקודם / ערך ממוצע לחודש הקודם
§ plugin.team_weeks.last.author.title: מספר המשימות לפי עובדים
§ plugin.team_weeks.last.days.title: מספר הימים ללא commits
§ plugin.team_weeks.last.best.title: הכי הרבה משימות בשבוע
§ plugin.team_weeks.last.quiet.title: שבוע שקט
§ plugin.team_weeks.last.quiet.description: הכי מעט משימות השבוע
§ plugin.team_weeks.last.vsPrev: לעומת השבוע הקודם
${recommendations}
`;
