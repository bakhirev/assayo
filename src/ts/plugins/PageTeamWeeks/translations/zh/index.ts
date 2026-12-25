import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: 按周
§ plugin.team_weeks.title: 按周统计
§ plugin.team_weeks.numberTasks: 任务数量
§ plugin.team_weeks.people: 员工人数
§ plugin.team_weeks.line: 行变更
§ plugin.team_weeks.lossesDetails: 谁没有做 commit
§ plugin.team_weeks.add: 已添加
§ plugin.team_weeks.change: 已修改
§ plugin.team_weeks.remove: 已删除
§ plugin.team_weeks.hasCommits: 有 commits
§ plugin.team_weeks.hasNotCommits: 没有 commits
§ plugin.team_weeks.last.title: 所选周的统计
§ plugin.team_weeks.last.titleDefault: 上一周
§ plugin.team_weeks.last.tasks.title: 每周任务数量
§ plugin.team_weeks.last.tasks.statusUp: 高于平均
§ plugin.team_weeks.last.tasks.statusMiddle: 处于平均范围
§ plugin.team_weeks.last.tasks.statusDown: 低于平均
§ plugin.team_weeks.last.tasks.thisWeek: 当前
§ plugin.team_weeks.last.tasks.prevWeek: 上一周
§ plugin.team_weeks.last.tasks.lastMonth: 平均
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: 已修改的代码行
§ plugin.team_weeks.last.changes.description: 新增、修改和删除的行
§ plugin.team_weeks.last.changes.scoring: 上一周的值 / 上一月的平均值
§ plugin.team_weeks.last.author.title: 按员工统计的任务数量
§ plugin.team_weeks.last.days.title: 无 commits 的天数
§ plugin.team_weeks.last.best.title: 本周任务最多
§ plugin.team_weeks.last.quiet.title: 安静的一周
§ plugin.team_weeks.last.quiet.description: 本周任务最少
§ plugin.team_weeks.last.vsPrev: 对比上周
${recommendations}
`;
