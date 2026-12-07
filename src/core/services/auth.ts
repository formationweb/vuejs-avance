export type LoginPayload = {
    email: string
    password: string
}
 
function fakeLoginRequest(payload: LoginPayload): Promise<{ token: string }> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                token: 'faketoken'
            })
        }, 100)
    })
}

export class AuthService {
    login(payload: LoginPayload): Promise<{ token: string }> {
        return fakeLoginRequest(payload)
    }
}