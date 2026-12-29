import ICommit, { ISystemCommit } from 'ts/interfaces/Commit';
import { HashMap } from 'ts/interfaces/HashMap';
import { increment } from "../../Math";

export interface Quality {
  regularCommits: number;
  systemCommits: number;

  withType: number;
  withTask: number;
  withScope: number;

  typeShare: number;
  taskShare: number;
  scopeShare: number;
}

export interface AuthorQuality extends Quality {
  author: string;
}

export interface TotalQuality extends Quality {
  byAuthor: AuthorQuality[];
}

function getShare(part: number, total: number) {
  return total ? Math.round((part / total) * 1000) / 1000 : 0;
}

export default class StatisticsByQuality {
  commits: HashMap<AuthorQuality> = new Map();

  totalInfo: TotalQuality = {} as TotalQuality;

  clear() {
    this.commits.clear();
    this.totalInfo = {} as TotalQuality;
  }

  addCommit(commit: ICommit | ISystemCommit) {
    const statistic = this.commits.get(commit.author);
    if (statistic) {
      this.#updateCommitByAuthor(statistic, commit);
    } else {
      this.#addCommitByAuthor(commit);
    }
  }

  #updateCommitByAuthor(statistic: AuthorQuality, commit: ICommit | ISystemCommit) {
    statistic.author = commit.author;
    if ((commit as ISystemCommit).commitType) {
      increment(statistic, 'systemCommits');
    } else {
      increment(statistic, 'regularCommits');
    }
    increment(statistic, 'withType', commit.type ? 1 : 0);
    increment(statistic, 'withTask', commit.task ? 1 : 0);
    increment(statistic, 'withScope', commit.scope ? 1 : 0);
  }

  #addCommitByAuthor(commit: ICommit | ISystemCommit) {
    const statistic = {} as AuthorQuality;
    this.#updateCommitByAuthor(statistic, commit);
    this.commits.set(commit.author, statistic);
  }

  updateTotalInfo() {
    const byAuthor = Array.from(this.commits.values())
      .sort((a: AuthorQuality, b: AuthorQuality) => a.regularCommits - b.regularCommits);

    const totalInfo = { byAuthor } as TotalQuality;
    byAuthor.forEach((author: AuthorQuality) => {
      increment(totalInfo, 'systemCommits', author.systemCommits);
      increment(totalInfo, 'regularCommits', author.regularCommits);
      increment(totalInfo, 'withType', author.withType);
      increment(totalInfo, 'withTask', author.withTask);
      increment(totalInfo, 'withScope', author.withScope);
      author.typeShare = getShare(author.withType, author.regularCommits);
      author.taskShare = getShare(author.withTask, author.regularCommits);
      author.withScope = getShare(author.withScope, author.regularCommits);
    });
    totalInfo.typeShare = getShare(totalInfo.withType, totalInfo.regularCommits);
    totalInfo.taskShare = getShare(totalInfo.withTask, totalInfo.regularCommits);
    totalInfo.withScope = getShare(totalInfo.withScope, totalInfo.regularCommits);

    this.totalInfo = totalInfo;
    this.commits = new Map();
  }
}
