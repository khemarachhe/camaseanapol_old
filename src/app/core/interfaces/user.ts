import { IFile } from "src/app/services/fireStorage.service";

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
    page_key: number;
    status: any;
    form_type?: any;
    member: any;
    ref?: string;
    isSpouse?: any;
    isHeader?: any;

    title: string;
    full_name: string;
    designation?: any;
    designationData?: any;
    designationKey?: any;
    person_type?: any;
    rank: string;
    gender: any;
    name_on_identification_pass: any;
    covid?: any;

    photo: any,
    photo_cp?: any,
    photo_booking?: any,

    organization: any;
    organization_address: any;
    telephone_no: any;
    mobile_no: any;
    fax_no: any;
    email: any;

    passport_no?: any;
    passport_place_of_issue?: any;
    passport_date_of_issue?: any;
    passport_date_of_issue_key?: any;
    passport_date_of_expiry?: any;
    passport_date_of_expiry_key?: any;

    arrival_date?: any;
    arrival_date_key?: any;
    arrival_date_hh?: any;
    arrival_date_mm?: any;
    arrival_date_flight_no?: any;
    arrival_date_airline?: any;

    departure_date?: any;
    departure_date_key?: any;
    departure_date_hh?: any;
    departure_date_mm?: any;
    departure_date_flight_no?: any;
    departure_date_airline?: any;
    flight_other?: any;

    meal_vegetarian?: any;
    meal_other?: any;
    meal_other_description?: any;

    size_a?: string;
    size_b?: string;
    size_c?: string;
    size_d?: string;
    size_e?: string;
    size_f?: string;
    size_g?: string;
    size_h?: string;
    size_i?: string;
    size_j?: string;

    golf_play?: any;
    golf_shirt_size?: any;
    golf_handicap?: any;

    hotel_address?: any;

    hotel_borne1?: any;
    hotel_borne2?: any;
    hotel_borne3?: any;

    hotel_checkIn_date?: any;
    hotel_checkIn_date_key?: any;
    hotel_checkOut_date?: any;
    hotel_checkOut_date_key?: any;

    hotel_room_type1?: any;
    hotel_room_price_usd1?: any;
    hotel_room_price_riel1?: any;

    hotel_room_type2?: any;
    hotel_room_price_usd2?: any;
    hotel_room_price_riel2?: any;

    hotel_room_type3?: any;
    hotel_room_price_usd3?: any;
    hotel_room_price_riel3?: any;

    hotel_room_note?: any;
    hotel_room_rate_included?: any;
    hotel_room_checkIn?: any;
    hotel_room_checkOut?: any;
    hotel_remark_payment?: any;
    hotel_contact?: any;

    isSubmitted: boolean;

}
export interface IUserGate {
    key: string;
    created_at?: any;
    created_by?: string;
    updated_at?: any;
    updated_by?: string;

    member?: any;
    role?: any;
    displayName?: string;
    gateName?: string;
    gateNameKey?: string;
    deviceName?: string;
    deviceNameKey?: string;
    emailVerified?:boolean;

    user_type?:any;
    pinCode?:any;
    phoneNumber?:any;
    email?:any;
    is_email?:any;
}


export interface IMember {
    key: string,
    created_at: any;
    created_by: string;
    updated_by?: string;
    updated_at?: any;
    keyword: string[];
    status: any;
    date_key: number;
    page_key: number;
    //store info
    order:number;
    file?: IFile,
    name: string;
    nameKey:string;
    country?:any;
    type:any;
}

export interface IContact {
    key: string,
    created_at: any;
    created_by: string;
    updated_by?: string;
    updated_at?: any;
    keyword: string[];
    status: any;
    date_key: number;
    page_key: number;
    //store info
    file?: IFile,
    name: string;
    nameKey:string;
    email:string;
    phone:string;
    designation:string;
    country_members:any[];
    country_members_obj:any;
}

export interface IAccountPinCode {
    key: string,
    created_at: any;
    created_by: string;
    updated_by?: string;
    updated_at?: any;
    keyword?: string[];
    status: any;
    date_key: number;
    page_key: number;
    //store info
    pinCode?: string;
    member?:any;
    name?:any;

    accountRef?:any;
}

////Add New Interface ///

export interface ICompany{
    key?:string;
    status:any;
    isDelete: boolean;
    created_at: Date;
    created_by: any;
    updated_by?: any;
    updated_at?: any;
    deleted_by?: any;
    deleted_at?: any;
    date_key?: any;
    page_key?: any;
    keyword:any;

    name:string;
    displayName:string;
    email:string;
    phone?:number;
    name_en:string;
    order:number;
    index:number;
    node:string;
    subOfDepartment?:any;

    headPosition: any[];
    headerOfficerKeys: string[];
    headerOfficer: any[];

    ranking:any;
}
