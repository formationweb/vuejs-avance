import { test, expect, describe, beforeEach, vi } from 'vitest'
import { flushPromises, mount, VueWrapper } from '@vue/test-utils'
import Login from '../Login.vue'
import { AUTH_SERVICE_TOKEN } from '../../token.ts'
import { createTestingPinia } from '@pinia/testing'

describe('Tester Users', () => {
    let component: VueWrapper
     let mockService: {
        login: ReturnType<typeof vi.fn>
    }

    beforeEach(() => {
        mockService = {
            login: vi.fn().mockResolvedValue({
                    token: 'faketoken'
                } )
        }

        component = mount(Login, {
            global: {
                provide: {
                    [AUTH_SERVICE_TOKEN]: mockService
                },
                plugins: [
                    createTestingPinia({
                        createSpy: vi.fn
                    })
                ]
            }
        })
    })

    test('soumission formulaire est ok', async () => {
        const emailInput = component.find<HTMLInputElement>('[test-input-email]')
        const emailPassword = component.find<HTMLInputElement>('[test-input-password]')
        const form = component.find<HTMLFormElement>('form')
        emailInput.setValue('ana@gmail.com')
        emailPassword.setValue('azertyui')
        await form.trigger('submit')
        expect(mockService.login).toHaveBeenCalledWith({
            email: 'ana@gmail.com',
            password: 'azertyui'
        })
    })
})