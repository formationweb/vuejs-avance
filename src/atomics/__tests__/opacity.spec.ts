import { test, expect, describe, beforeEach, vi } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import Opacity from '../Opacity.vue'

describe('Tester Users', () => {
    let component: VueWrapper

    beforeEach(() => {
        component = mount(Opacity, {
            props: {
                color: 'black',
                opacity: 0.5
            }
        })
    })

    test('vérifier opacité impact sur input et la div', () => {
        const input = component.find<HTMLInputElement>('[test-input]')
        const preview = component.find<HTMLDivElement>('[test-preview]')
        expect(input.element.value).toBe('0.5')
        expect(preview.element.style.opacity).toBe('0.5')
    })

    test('vérifier modification input, émet opacity', async () => {
         const input = component.find<HTMLInputElement>('[test-input]')
         input.setValue('0.2') 
         await input.trigger('input')
         expect(component.emitted('change')?.[1]).toEqual([0.2])
    })
})