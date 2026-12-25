import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: 주별
§ plugin.team_weeks.title: 주별 통계
§ plugin.team_weeks.numberTasks: 작업 수
§ plugin.team_weeks.people: 직원 수
§ plugin.team_weeks.line: 줄 변경
§ plugin.team_weeks.lossesDetails: commit하지 않은 사람
§ plugin.team_weeks.add: 추가됨
§ plugin.team_weeks.change: 변경됨
§ plugin.team_weeks.remove: 제거됨
§ plugin.team_weeks.hasCommits: commits가 있었음
§ plugin.team_weeks.hasNotCommits: commits가 없었음
§ plugin.team_weeks.last.title: 선택한 주의 통계
§ plugin.team_weeks.last.titleDefault: 지난주
§ plugin.team_weeks.last.tasks.title: 주당 작업 수
§ plugin.team_weeks.last.tasks.statusUp: 평균보다 높음
§ plugin.team_weeks.last.tasks.statusMiddle: 평균 범위 내
§ plugin.team_weeks.last.tasks.statusDown: 평균보다 낮음
§ plugin.team_weeks.last.tasks.thisWeek: 현재
§ plugin.team_weeks.last.tasks.prevWeek: 이전
§ plugin.team_weeks.last.tasks.lastMonth: 평균
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: 변경된 코드 줄
§ plugin.team_weeks.last.changes.description: 추가, 변경, 삭제된 줄
§ plugin.team_weeks.last.changes.scoring: 이전 주 값 / 이전 달 평균값
§ plugin.team_weeks.last.author.title: 직원별 작업 수
§ plugin.team_weeks.last.days.title: commits가 없는 일수
§ plugin.team_weeks.last.best.title: 주간 작업이 가장 많음
§ plugin.team_weeks.last.quiet.title: 한산한 주
§ plugin.team_weeks.last.quiet.description: 이번 주 작업이 가장 적음
§ plugin.team_weeks.last.vsPrev: 이전 주 대비
${recommendations}
`;
