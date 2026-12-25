import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: 週別
§ plugin.team_weeks.title: 週別統計
§ plugin.team_weeks.numberTasks: タスク数
§ plugin.team_weeks.people: スタッフ数
§ plugin.team_weeks.line: 行の変更
§ plugin.team_weeks.lossesDetails: commit しなかった人
§ plugin.team_weeks.add: 追加
§ plugin.team_weeks.change: 変更
§ plugin.team_weeks.remove: 削除
§ plugin.team_weeks.hasCommits: commits があった
§ plugin.team_weeks.hasNotCommits: commits がなかった
§ plugin.team_weeks.last.title: 選択した週の統計
§ plugin.team_weeks.last.titleDefault: 直近の週
§ plugin.team_weeks.last.tasks.title: 週あたりのタスク数
§ plugin.team_weeks.last.tasks.statusUp: 平均より高い
§ plugin.team_weeks.last.tasks.statusMiddle: 平均の範囲内
§ plugin.team_weeks.last.tasks.statusDown: 平均より低い
§ plugin.team_weeks.last.tasks.thisWeek: 当週
§ plugin.team_weeks.last.tasks.prevWeek: 前週
§ plugin.team_weeks.last.tasks.lastMonth: 平均
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: 変更されたコード行
§ plugin.team_weeks.last.changes.description: 追加、変更、削除された行
§ plugin.team_weeks.last.changes.scoring: 前週の値 / 前月の平均値
§ plugin.team_weeks.last.author.title: スタッフ別タスク数
§ plugin.team_weeks.last.days.title: commits のない日数
§ plugin.team_weeks.last.best.title: 週のタスクが最多
§ plugin.team_weeks.last.quiet.title: 静かな週
§ plugin.team_weeks.last.quiet.description: 今週のタスクが最少
§ plugin.team_weeks.last.vsPrev: 前週比
${recommendations}
`;
