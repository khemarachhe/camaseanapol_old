export interface IUser {
    key: string;
    uid: string;
    email: string;
    displayName: string;
    photoURL: string;
    emailVerified: boolean;
}

export interface IHeadOfDelegationForm {
    key: string;
    create_date?: Date;
    create_date_key?: any;
    create_by?: any;
    update_date?: Date;
    update_date_key?: any;
    update_by?: any;
    page_key:number;
    status: any;
    form_type?: any;

    title: string;
    full_name: string;
    designation: string;
    rank: string;
    gender: any;
    name_on_identification_pass: any;

    organization: any;
    organization_address: any;
    telephone_no: any;
    mobile_no: any;
    fax_no: any;
    email: any;

    passport_no: any;
    passport_place_of_issue: any;
    passport_date_of_issue: any;
    passport_date_of_expiry: any;

    arrival_date: any;
    arrival_date_flight_no: any;
    arrival_date_airline: any;

    departure_date: any;
    departure_date_flight_no: any;
    departure_date_airline: any;
    flight_other: any;

    meals_provide: any;
    meals_other: any;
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
    deviceName:string;
    deviceNameKey:string;
}