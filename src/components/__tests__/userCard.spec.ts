import { User } from './../../core/interfaces/user';
import { USER_SERVICE_TOKEN } from './../../token';
import { test, expect, describe, beforeEach, vi } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import UserCard from '../UserCard.vue'

describe('Tester Users', () => {
    let component: VueWrapper

    beforeEach(() => {
        component = mount(UserCard, {
            props: {
                user: {
                    id: 1,
                    name: 'ben',
                    email: 'ana@gmail.com',
                    username: 'test'
                }
            }
        })
    })

    test('Tester Card', () => {
       expect(component.text()).toContain('ben')
       expect(component.text()).toContain('ana@gmail.com')
    })
})