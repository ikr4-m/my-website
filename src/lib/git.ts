import { GitRepositoryUrl } from './consts'

type GitCommit = {
  sha: string
  message: string
  actor: string
  date: Date
}

type SupportedGitProvider = 'unknown' | 'github'

const getGitProvider = (url: URL): SupportedGitProvider => {
  switch (url.hostname) {
    case 'github.com':
      return 'github'
    default:
      return 'unknown'
  }
}

export const fetchLatestGitCommit = async (): Promise<GitCommit> => {
  const commit: GitCommit = {
    sha: '', message: '', actor: '', date: new Date()
  }
  if (GitRepositoryUrl === '') return commit

  const url = new URL(GitRepositoryUrl)
  const provider = getGitProvider(url)

  if (provider === 'unknown') return commit

  // Most of the time the format is /<owner>/<repo|group>/<repo>
  const repos = url.pathname.slice(1)
  
  try {
    if (provider === 'github') {
      const res = await fetch(`https://api.github.com/repos/${repos}/commits?per_page=1`)
      if (!res.ok) throw new Error(`Github return ${res.status}: ${res.statusText}`)

      type GitHubCommitPerson = {
        name: string
        email: string
        date: string
      }
      type GitHubCommit = {
        author: GitHubCommitPerson
        message: string
        url: string
      }
      type GitHubResponse = {
        sha: string
        commit: GitHubCommit
      }
      const resJson: GitHubResponse = (await res.json())[0]
      const gitResp = resJson.commit
      commit.actor = `${gitResp.author.name} <${gitResp.author.email}>`
      commit.sha = resJson.sha
      commit.message = gitResp.message
      commit.date = new Date(gitResp.author.date)
    }
  } catch (e) {
    console.error(e)
  }

  return commit
}
