import { User } from './../../core/interfaces/user';
import { USER_SERVICE_TOKEN } from './../../token';
import { test, expect, describe, beforeEach, vi } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import Users from '../Users.vue'
import UserCard from '../UserCard.vue'
import { createTestingPinia } from '@pinia/testing';

// class UserServiceMock {
//     async getAll(): Promise<User[]> {
//         return [
//             {
//                 id: 1,
//                 name: 'ana',
//                 email: 'ana@gmail.com',
//                 username: 'test'
//             }
//         ]
//     }
// }

describe('Tester Users', () => {
    let component: VueWrapper
    let mockService: {
        getAll: ReturnType<typeof vi.fn>
    }

    beforeEach(() => {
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

        component = mount(Users, {
            global: {
                provide: {
                    [USER_SERVICE_TOKEN]: mockService
                }
            },
            props: {
                test: 'fizfiz'
            },
            plugins: [
                createTestingPinia({
                    createSpy: vi.fn,
                    stubActions: false
                })
            ]
        })
    })

    test('Liste users fonctionne', () => {
       const elements = component.findAllComponents(UserCard)
       //expect(elements.length).toBeGreaterThan(0)
       expect(elements.length).toBe(1)
       expect(elements[0].text()).toContain('ana')
    })
})