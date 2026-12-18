import type { UserAuth } from "./user"


export type Auth = {
    authenticated: false,

} | {
    authenticated: true,
    user: UserAuth

}