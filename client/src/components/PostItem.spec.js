import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import PostItem from '../components/PostItem.vue'

const router = createRouter({ history: createMemoryHistory(), routes: [] })

const basePost = {
  id: 1,
  title: 'Vite 五分钟开博客',
  category: '技术',
  createdAt: '2026-12-17',
  views: 42,
  likes: 10,
  summary: '从零开始用 Vite 搭一个博客',
  tags: ['Vue', 'Vite'],
}

function mountPost(post = basePost) {
  return mount(PostItem, { props: { post }, global: { plugins: [router] } })
}

describe('PostItem 组件', () => {
  it('正确渲染标题、分类、时间', () => {
    const w = mountPost()
    expect(w.text()).toContain('Vite 五分钟开博客')
    expect(w.text()).toContain('技术')
    expect(w.text()).toContain('2026-12-17')
  })

  it('显示浏览量和点赞数', () => {
    const w = mountPost()
    expect(w.text()).toContain('👁 42')
    expect(w.text()).toContain('❤ 10')
  })

  it('点击点赞按钮触发 like 事件并传 post id', async () => {
    const w = mountPost()
    await w.find('button.btn-like').trigger('click')
    expect(w.emitted('like')).toBeTruthy()
    expect(w.emitted('like')[0]).toEqual([1])
  })

  it('summary 为空时不渲染摘要段落', () => {
    const w = mountPost({ ...basePost, summary: '' })
    expect(w.find('.post-summary').exists()).toBe(false)
  })

  it('tags 为空数组时不渲染标签区', () => {
    const w = mountPost({ ...basePost, tags: [] })
    expect(w.find('.tags').exists()).toBe(false)
  })

  it('tags 有值时渲染 #前缀标签', () => {
    const w = mountPost()
    expect(w.text()).toContain('#Vue')
    expect(w.text()).toContain('#Vite')
  })

  it('views 和 likes 为 undefined 时显示 0', () => {
    const w = mountPost({ ...basePost, views: undefined, likes: undefined })
    expect(w.text()).toContain('👁 0')
    expect(w.text()).toContain('❤ 0')
  })
})
