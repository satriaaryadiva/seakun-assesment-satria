import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import FilterBox from '../src/components/FilterBox.vue'

describe('FilterBox', () => {
  it('emits submitFilter when submit clicked', async () => {
    const wrapper = mount(FilterBox, { props: { initialSearch: '' } })
    const input = wrapper.find('input')
    await input.setValue('abc')
    await wrapper.find('button.btn').trigger('click')
    expect(wrapper.emitted()).toHaveProperty('submitFilter')
    expect(wrapper.emitted('submitFilter')[0]).toEqual(['abc'])
  })

  it('resets correctly', async () => {
    const wrapper = mount(FilterBox, { props: { initialSearch: 'x' } })
    await wrapper.find('button.ghost').trigger('click')
    expect(wrapper.emitted()).toHaveProperty('reset')
  })
})
