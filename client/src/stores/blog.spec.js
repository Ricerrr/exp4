import { describe, it, expect } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useBlogStore } from './blog'

describe('Blog Store', () => {
  it('categories 包含 全部 作为第一项', () => {
    setActivePinia(createPinia())
    const s = useBlogStore()
    expect(s.categories[0]).toBe('全部')
    expect(s.categories).toContain('技术')
    expect(s.categories).toContain('随笔')
  })

  it('allTags 包含 Vue 和 Vite', () => {
    setActivePinia(createPinia())
    const s = useBlogStore()
    expect(s.allTags).toContain('Vue')
    expect(s.allTags).toContain('Vite')
    expect(s.allTags.length).toBeGreaterThanOrEqual(6)
  })
})
