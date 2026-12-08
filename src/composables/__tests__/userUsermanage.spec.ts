import { mount } from '@vue/test-utils';
import { describe, expect, test, vi } from 'vitest';
import { useUserManage } from '../useUserManage'
import { USER_SERVICE_TOKEN } from '../../token';
import { UserService } from '../../core/services/user';
import { Ref } from 'vue';
import { User } from '../../core/interfaces/user';
import { createTestingPinia } from '@pinia/testing';

describe('Tester useUserManage', () => {
    let mockService: {
        getAll: ReturnType<typeof vi.fn>
    }
    let result: { users: Ref<User[]>, getAllUsers: () => Promise<User[]> }
    
    function mountComposable() {
        mockService = {
            getAll: vi.fn().mockResolvedValue([
                {
                    id: 1,
                    name: 'ana',
                    email: 'ana@gmail.com',
                    username: 'test'
                }
            ])
        }
        mount({
            template: '<div/>',
            setup() {
                result = useUserManage() as any
            }
        }, {
            global: {
                provide: {
                    [USER_SERVICE_TOKEN]: mockService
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
        const { users, getAllUsers } = mountComposable()
        await getAllUsers()
        expect(mockService.getAll).toHaveBeenCalled()
       // expect(mockService.getAll).toHaveBeenCalledWith()
        expect(users.value.length).toBeGreaterThan(0)
    })
})