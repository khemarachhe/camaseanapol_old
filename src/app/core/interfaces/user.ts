export interface IUser {
    key: string;
    uid: string;
    email: string;
    displayName: string;
    photoURL: string;
    emailVerified: boolean;
}

export interface IUserGate {
    key: string;
    created_at:any;
    created_by:string;
    updated_at:any;
    updated_by:string;

    role?:any;
    displayName?:string;
    gateName:string;
    gateNameKey:string;
}