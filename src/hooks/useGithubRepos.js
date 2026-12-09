import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * Custom Hook lấy danh sách repository công khai từ GitHub API.
 * Quản lý 4 trạng thái: 'loading' | 'success' | 'empty' | 'error'.
 * Tự động hủy request đang chạy bằng AbortController khi unmount hoặc đổi username.
 */
export function useGithubRepos(username) {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [prevUsername, setPrevUsername] = useState(username)
  const [reloadCount, setReloadCount] = useState(0)
  const abortControllerRef = useRef(null)

  if (username !== prevUsername) {
    setPrevUsername(username)
    setStatus('loading')
    setError(null)
  }

  const refetch = useCallback(() => {
    setStatus('loading')
    setError(null)
    setReloadCount((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    const controller = new AbortController()
    abortControllerRef.current = controller

    const loadRepos = async () => {
      const trimmedUsername = username?.trim()
      if (!trimmedUsername) {
        await Promise.resolve()
        if (controller.signal.aborted) return
        setRepos([])
        setError('Tên người dùng GitHub không hợp lệ.')
        setStatus('error')
        return
      }

      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(trimmedUsername)}/repos?sort=updated&per_page=6`,
          {
            signal: controller.signal,
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        )

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error(
              'Đã vượt quá giới hạn truy cập GitHub API (HTTP 403). Vui lòng thử lại sau.'
            )
          }
          if (response.status === 404) {
            throw new Error(
              `Không tìm thấy tài khoản GitHub "${trimmedUsername}" (HTTP 404).`
            )
          }
          throw new Error(`Không thể tải dữ liệu GitHub (HTTP ${response.status}).`)
        }

        const data = await response.json()
        if (controller.signal.aborted) {
          return
        }

        if (!Array.isArray(data)) {
          throw new Error('Dữ liệu trả về từ GitHub API không đúng định dạng.')
        }

        if (data.length === 0) {
          setRepos([])
          setStatus('empty')
          return
        }

        setRepos(data)
        setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError' || controller.signal.aborted) {
          return
        }

        setRepos([])
        setError(
          err instanceof Error
            ? err.message
            : 'Lỗi kết nối khi tải danh sách repository từ GitHub.'
        )
        setStatus('error')
      }
    }

    loadRepos()

    return () => {
      controller.abort()
    }
  }, [username, reloadCount])

  return {
    repos,
    status,
    error,
    refetch,
  }
}

export default useGithubRepos