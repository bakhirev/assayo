import React from 'react';
import { observer } from 'mobx-react-lite';

import statisticStore from 'ts/store/StatisticsByCommitsStore';
import { StatisticsWeekTotal } from 'ts/helpers/StatisticsByCommits/components/weeks';
import { StateCard, Title, SmallCardWithIcon, Section, SectionColumn } from 'ts/components/Layout';
import { PieChart } from 'ts/components/Charts';

import { getMinMaxStatistic, getMiddleValues } from './helpers';
import style from './index.module.scss';

interface WeekInfoProps {
  weeks: StatisticsWeekTotal[];
  index: number;
}

function getStatus(value: number, middleValue: number) {
  const diff = Math.abs(value - middleValue);
  if (diff <= 1) return 'plugin.team_weeks.last.tasks.statusMiddle';
  if (value > middleValue) return 'plugin.team_weeks.last.tasks.statusUp';
  return 'plugin.team_weeks.last.tasks.statusDown';
}

const WeekInfo = observer(({ weeks, index }: WeekInfoProps): React.ReactElement | null => {
  const lastWeek = weeks?.[index];
  if (!lastWeek) return null;

  const prevWeek = weeks[index + 1];
  const minMaxStatistic = getMinMaxStatistic(lastWeek.authors);
  const middleValues = getMiddleValues(weeks, index);
  const title = index
    ? 'plugin.team_weeks.last.titleDefault'
    : 'plugin.team_weeks.last.title';

  return (
    <>
      <Title title={title}/>

      <div className={style.plugin_team_weeks_info_tasks}>
        <StateCard
          title="plugin.team_weeks.last.tasks.title"
          status={getStatus(lastWeek.totalTasks, middleValues.totalTasks)}
          value={[
            lastWeek.totalTasks,
            prevWeek.totalTasks,
            middleValues.totalTasks,
          ]}
          description={[
            "plugin.team_weeks.last.tasks.thisWeek",
            "plugin.team_weeks.last.tasks.prevWeek",
            "plugin.team_weeks.last.tasks.lastMonth"
          ]}
        />

        <SmallCardWithIcon
          value={minMaxStatistic.totalTasks?.maxData}
          icon="./assets/cards/positive.svg"
          title="plugin.team_weeks.last.best.title"
        />

        <StateCard
          title="plugin.team_weeks.last.changes.title"
          status={getStatus(lastWeek.totalChanges, middleValues.totalChanges)}
          value={[
            lastWeek.totalChanges,
            prevWeek.totalChanges,
            middleValues.totalChanges,
          ]}
          description={[
            "plugin.team_weeks.last.tasks.thisWeek",
            "plugin.team_weeks.last.tasks.prevWeek",
            "plugin.team_weeks.last.tasks.lastMonth"
          ]}
        />
      </div>

      <Section>
        <SectionColumn>
          <PieChart
            title="plugin.team_weeks.last.days.title"
            value={lastWeek.totalDaysWithoutCommits}
            details={lastWeek.totalDaysWithoutCommitsByAuthor}
            order={statisticStore.statisticsByCommits.author.list}
            limit={1}
            description="common.statistic.days"
          />
        </SectionColumn>
        <SectionColumn>
          <PieChart
            title="plugin.team_weeks.last.author.title"
            value={lastWeek.totalTasks}
            details={lastWeek.tasksByAuthor}
            order={statisticStore.statisticsByCommits.author.list}
            limit={1}
            description="common.statistic.tasks"
          />
        </SectionColumn>
      </Section>
    </>
  );
});

export default WeekInfo;
