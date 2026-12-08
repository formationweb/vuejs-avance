import { mount } from '@vue/test-utils';
import { describe, expect, test, vi } from 'vitest';
import { useAuth } from '../useAuth'
import { AUTH_SERVICE_TOKEN } from '../../token';
import { Ref } from 'vue';
import { createTestingPinia } from '@pinia/testing';
import { useAuthStore } from '../../store/auth';

describe('Tester useAuth', () => {
    let mockService: {
        login: ReturnType<typeof vi.fn>
    }
    let result: any
    let store: any
    
    function mountComposable() {
        mockService = {
            login: vi.fn().mockResolvedValue({
                token: 'faketoken'
            })
        }
        mount({
            template: '<div/>',
            setup() {
                result = useAuth() as any
                store = useAuthStore()
            }
        }, {
            global: {
                provide: {
                    [AUTH_SERVICE_TOKEN]: mockService
                },
                plugins: [
                    createTestingPinia({
                        createSpy: vi.fn,
                        stubActions: false
                    })
                ]
            }
        })

        return result
    }

    test('Vérifier que users prop est remplie', async () => {
        const { login, form } = mountComposable()
        form.email = 'ana@gmail.com'
        form.password = 'azertyui'
        await login()
        expect(mockService.login).toHaveBeenCalled()
        expect(store.token).toBe('faketoken')
    })
})