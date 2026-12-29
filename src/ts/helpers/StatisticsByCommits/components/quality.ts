import ICommit, { ISystemCommit } from 'ts/interfaces/Commit';
import IHashMap from 'ts/interfaces/HashMap';

export interface StatisticsQualityAuthor {
  author: string;
  commits: number;
  typeShare: number;
  taskShare: number;
}

export interface StatisticsQuality {
  regularCommits: number;
  systemCommits: number;
  withType: number;
  withTask: number;
  withScope: number;
  withTypeAndTask: number;
  typeShare: number;
  taskShare: number;
  scopeShare: number;
  byAuthor: StatisticsQualityAuthor[];
}

interface StatisticsQualityAuthorCommit {
  author: string;
  commits: number;
  withType: number;
  withTask: number;
}

function getShare(part: number, total: number) {
  return total ? Math.round((part / total) * 1000) / 1000 : 0;
}

function getEmptyTotalInfo(): StatisticsQuality {
  return {
    regularCommits: 0,
    systemCommits: 0,
    withType: 0,
    withTask: 0,
    withScope: 0,
    withTypeAndTask: 0,
    typeShare: 0,
    taskShare: 0,
    scopeShare: 0,
    byAuthor: [],
  };
}

export default class StatisticsByQuality {
  commits: IHashMap<StatisticsQualityAuthorCommit> = {};

  totalInfo: StatisticsQuality = getEmptyTotalInfo();

  regularCommits: number = 0;

  systemCommits: number = 0;

  withType: number = 0;

  withTask: number = 0;

  withScope: number = 0;

  withTypeAndTask: number = 0;

  clear() {
    this.commits = {};
    this.totalInfo = getEmptyTotalInfo();
    this.regularCommits = 0;
    this.systemCommits = 0;
    this.withType = 0;
    this.withTask = 0;
    this.withScope = 0;
    this.withTypeAndTask = 0;
  }

  addCommit(commit: ICommit | ISystemCommit) {
    if ((commit as ISystemCommit).commitType) {
      this.systemCommits += 1;
      return;
    }

    const regularCommit = commit as ICommit;
    this.regularCommits += 1;
    if (regularCommit.type) this.withType += 1;
    if (regularCommit.task) this.withTask += 1;
    if (regularCommit.scope) this.withScope += 1;
    if (regularCommit.type && regularCommit.task) this.withTypeAndTask += 1;

    if (this.commits.hasOwnProperty(regularCommit.author)) {
      this.#updateCommitByAuthor(regularCommit);
    } else {
      this.#addCommitByAuthor(regularCommit);
    }
  }

  #updateCommitByAuthor(commit: ICommit) {
    const statistic = this.commits[commit.author];
    statistic.commits += 1;
    if (commit.type) statistic.withType += 1;
    if (commit.task) statistic.withTask += 1;
  }

  #addCommitByAuthor(commit: ICommit) {
    this.commits[commit.author] = {
      author: commit.author,
      commits: 1,
      withType: commit.type ? 1 : 0,
      withTask: commit.task ? 1 : 0,
    };
  }

  updateTotalInfo() {
    this.totalInfo = {
      regularCommits: this.regularCommits,
      systemCommits: this.systemCommits,
      withType: this.withType,
      withTask: this.withTask,
      withScope: this.withScope,
      withTypeAndTask: this.withTypeAndTask,
      typeShare: getShare(this.withType, this.regularCommits),
      taskShare: getShare(this.withTask, this.regularCommits),
      scopeShare: getShare(this.withScope, this.regularCommits),
      byAuthor: Object.values(this.commits)
        .map((item: StatisticsQualityAuthorCommit): StatisticsQualityAuthor => ({
          author: item.author,
          commits: item.commits,
          typeShare: getShare(item.withType, item.commits),
          taskShare: getShare(item.withTask, item.commits),
        }))
        .sort((dotA: StatisticsQualityAuthor, dotB: StatisticsQualityAuthor) => (
          dotB.commits - dotA.commits
        )),
    };
  }
}
