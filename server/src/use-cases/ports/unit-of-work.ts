
export interface UnitOfWork<TRepos> {
  run<TResult>(work: (repos: TRepos) => Promise<TResult>): Promise<TResult>
}