const API = "https://jsonplaceholder.typicode.com/users";

describe('Page utilisateurs', () => {
    beforeEach(() => {
        cy.intercept('GET', API, { fixture: 'users.json' }).as('getUsers')
        cy.visit('/',{
            onBeforeLoad: (window) => window.localStorage.setItem('vuejs', 'faketoken')
        })
        cy.wait('@getUsers')
    })

    it('affiche bien la liste users', () => {
        cy.get('tbody > tr').should('have.length', 2)
    })
})