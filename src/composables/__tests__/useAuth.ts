import { mount } from '@vue/test-utils';
import { describe, expect, test, vi } from 'vitest';
import { useAuth } from '../useAuth'
import { AUTH_SERVICE_TOKEN } from '../../token';
import { Ref } from 'vue';

describe('Tester useAuth', () => {
    let mockService: {
        login: ReturnType<typeof vi.fn>
    }
    let result: any
    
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
            }
        }, {
            global: {
                provide: {
                    [AUTH_SERVICE_TOKEN]: mockService
                }
            }
        })

        return result
    }

    test('Vérifier que users prop est remplie', async () => {
        const { login, form, token } = mountComposable()
        form.email = 'ana@gmail.com'
        form.password = 'azertyui'
        await login()
        expect(mockService.login).toHaveBeenCalled()
        expect(token.value).toBe('faketoken')
    })
})