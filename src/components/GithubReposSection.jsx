import {
  AlertCircle,
  Code2,
  ExternalLink,
  FolderGit2,
  Loader2,
  RefreshCw,
  Star,
} from 'lucide-react'
import useGithubRepos from '../hooks/useGithubRepos'

const GITHUB_USERNAME = 'NguyenTrungKien-Kos'
const SKELETON_ITEMS = [1, 2, 3, 4, 5, 6]

function RepoCard({ repo }) {
  const starCount = repo.stargazers_count ?? 0

  return (
    <li className="flex flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]/70">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="break-words text-lg font-bold text-[#f9f9f9]">
          {repo.name}
        </h3>

        <span
          aria-label={`${starCount} stars`}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#cb41c6]/60 bg-[#270d54]/85 px-2.5 py-0.5 text-xs font-semibold text-[#f9f9f9]"
        >
          <Star className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          <span>{starCount}</span>
        </span>
      </div>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-[#f9f9f9]/90">
        {repo.description || 'No description'}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-300/15 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
          <Code2 className="h-4 w-4 text-[#e879f9]" aria-hidden="true" />
          <span>{repo.language || 'Unknown'}</span>
        </span>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${repo.name} repository on GitHub in a new tab`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/30 bg-[#270d54]/90 px-3 py-1.5 text-xs font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:bg-[#a21caf] hover:text-white"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </li>
  )
}

function GithubReposSection() {
  const { repos, status, error, refetch } = useGithubRepos(GITHUB_USERNAME)

  return (
    <section
      id="github-repos"
      aria-labelledby="github-repos-heading"
      className="mx-auto max-w-5xl px-4 py-12 md:py-16"
    >
      <h2
        id="github-repos-heading"
        className="mb-8 text-center text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl"
      >
        GitHub Repositories
      </h2>

      {status === 'loading' && (
        <div aria-busy="true" aria-live="polite">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-[#f9f9f9]/90">
            <Loader2
              className="h-4 w-4 animate-spin text-[#e879f9] motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>Đang tải danh sách repository từ GitHub...</span>
          </div>

          <ul
            aria-hidden="true"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {SKELETON_ITEMS.map((item) => (
              <li
                key={item}
                className="flex h-44 flex-col justify-between rounded-2xl border border-slate-300/20 bg-[#1b073d]/65 p-6 shadow-lg"
              >
                <div className="space-y-3">
                  <div className="h-5 w-2/3 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
                </div>
                <div className="flex items-center justify-between pt-4">
                  <div className="h-4 w-20 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
                  <div className="h-7 w-20 animate-pulse rounded-lg bg-slate-300/20 motion-reduce:animate-none" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl border border-rose-400/50 bg-[#1b073d]/85 p-6 text-center shadow-lg backdrop-blur-[2px]"
        >
          <AlertCircle className="h-8 w-8 text-rose-300" aria-hidden="true" />
          <p className="text-sm font-medium text-rose-200 sm:text-base">
            {error || 'Không thể tải danh sách repository từ GitHub.'}
          </p>
          <button
            type="button"
            onClick={refetch}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#a21caf] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {status === 'empty' && (
        <div
          role="status"
          className="mx-auto flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 text-center shadow-lg backdrop-blur-[2px]"
        >
          <FolderGit2
            className="h-8 w-8 text-[#e879f9]"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-[#f9f9f9]/90 sm:text-base">
            Hiện chưa có repository công khai nào trên tài khoản GitHub này.
          </p>
        </div>
      )}

      {status === 'success' && (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default GithubReposSection