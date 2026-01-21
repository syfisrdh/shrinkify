import { useState, useCallback, useRef } from "react"
import type { LinkHistoryItem } from "@/types/link"
import { getClientId } from "@/hooks/use-client-id"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export function useLinks() {
  const [history, setHistory] = useState<LinkHistoryItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [searchQuery, setSearchQuery] = useState("")
  const [sortOrder, setSortOrder] = useState("newest")
  const abortControllerRef = useRef<AbortController | null>(null)

  const clientId = getClientId()

  /*
   * Fetch the list of links with pagination, search, and sorting.
   */
  const fetchLinks = useCallback(async (page: number, search?: string, sort?: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    const controller = new AbortController()
    abortControllerRef.current = controller

    try {
      setLoading(true)

      const currentSearch = search !== undefined ? search : searchQuery
      const currentSort = sort !== undefined ? sort : sortOrder

      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: "5",
        sort: currentSort
      })

      if (currentSearch) {
        queryParams.append("search", currentSearch)
      }

      if (clientId) {
        queryParams.append("client_id", clientId)
      }

      const response = await fetch(`${API_URL}/links?${queryParams.toString()}`, {
        signal: controller.signal
      })

      if (response.ok) {
        const data = await response.json()

        const historyWithDates: LinkHistoryItem[] = data.items.map((item: any) => ({
          id: item.id.toString(),
          originalUrl: item.original_url,
          shortUrl: `${API_URL}/${item.short_code}`,
          shortCode: item.short_code,
          createdAt: new Date(item.created_at)
        }))

        setHistory(historyWithDates)
        setTotalPages(data.totalPages)
        setCurrentPage(data.page)
      } else {
        setError("Failed to fetch links")
      }
    } catch (e: any) {
      if (e.name === "AbortError") {
        console.log("Request aborted")
        return
      }
      console.error("Failed to fetch history:", e)
      setError("Failed to connect to server")
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false)
        abortControllerRef.current = null
      }
    }
  }, [searchQuery, sortOrder, clientId])

  /*
   * Creates a new short link from the provided original URL.
   */
  const createLink = async (originalUrl: string) => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/links`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          original_url: originalUrl,
          client_id: clientId,
          created_at: new Date().toISOString()
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to shorten URL")
      }

      const data = await response.json()
      await fetchLinks(1)

      return {
        success: true,
        shortUrl: `${API_URL}/${data.short_code}`,
        shortCode: data.short_code
      }
    } catch (err) {
      console.error(err)
      return { success: false, error: "Failed to shorten URL" }
    } finally {
      setLoading(false)
    }
  }

  /*
   * Soft delete a link from short code.
   */
  const deleteLink = async (shortCode: string) => {
    try {
      const queryParams = new URLSearchParams()
      if (clientId) {
        queryParams.append("client_id", clientId)
      }

      const url = `${API_URL}/links/${shortCode}${queryParams.toString() ? '?' + queryParams.toString() : ''}`
      const response = await fetch(url, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete link")
      }

      await fetchLinks(currentPage)
      return true
    } catch (err) {
      console.error("Failed to delete link:", err)
      return false
    }
  }

  return {
    history,
    loading,
    error,
    currentPage,
    totalPages,
    fetchLinks,
    createLink,
    deleteLink,
    searchQuery,
    setSearchQuery,
    sortOrder,
    setSortOrder
  }
}