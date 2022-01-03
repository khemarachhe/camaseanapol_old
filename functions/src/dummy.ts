export const CONFIG = {
    eKey: "123456$#@$^@1ERF",
}

export const formType = {
    form1: { key: 1, text: 'Head of Delegation (HOD)' },
    form15: { key: 1.5, text: 'Spouse of (HOD)' },
    form2: { key: 2, text: 'Deputy Head of Delegation (DHOD)' },
    form25: { key: 2.5, text: 'Spouse of (DHOD)' },
    form3: { key: 3, text: 'Delegates' },
    form35: { key: 3.5, text: 'Spouse of Delegates' },
    form4: { key: 4, text: 'GOLFER' },
    form45: { key: 4.5, text: 'Spouse of GOLFER' },
}

export const SCAN_CARD_TYPE = {
    students: { key: 1, name: 'Students', kh_name: 'សិស្ស' },
    lectures: { key: 2, name: 'Lectures', kh_name: 'សាស្ត្រាចារ្យ' },
    employees: { key: 3, name: 'Employees', kh_name: 'បុគ្គលិក' },
}

export const MATERIAL_TYPES = {
    LESSON: { key: 1, name: 'Lesson' },
    SECTION: { key: 2, name: 'Section' },
    MATERIAL: { key: 3, name: 'Material' },
}

export const paymentStatus = {
    paid: { key: 1, text: "Paid" },
    unpaid: { key: 2, text: "Unpaid" },
    prepaid: { key: 3, text: "Prepaid" },
    void: { key: 4, text: "Void" },
};

export const invoiceTypesObj = {
    testing: { key: 1, text: "Testing" },
    tuitionFee: { key: 2, text: "Tuition Fee" },
    shortCourse: { key: 3, text: "Short Course" },
    abcCourse: { key: 4, text: "Academic Bridging Course" },
    spel: { key: 5, text: "SPEL" },
    miscellaneous: { key: 6, text: "Miscellaneous" },
    scholarshipPenalty: { key: 7, text: "Scholarship Penalty" },
    registrationFee: { key: 8, text: "Registration Fee" },
    admissionFee: { key: 9, text: "Admission Fee" },
    otherFee: { key: 10, text: "Other Fee" },
};

export const invoiceTypesArray = [
    { key: 1, text: "Testing" },
    { key: 2, text: "Tuition Fee" },
    { key: 3, text: "Short Course" },
    { key: 4, text: "Academic Bridging Course" },
    { key: 5, text: "SPEL" },
    { key: 6, text: "Miscellaneous" },
    { key: 7, text: "Scholarship Penalty" },
    { key: 8, text: "Registration Fee" },
    { key: 9, text: "Admission Fee" },
    { key: 10, text: "Other Fee" },
];

export const academicProgramObj = {
    associate: { key: 'associate', routerId: 'associate', active: true, icon: 'supervised_user_circle', name: 'Associate', order: 0, text: 'Associate', level: 'Undergraduate', type: 'ACADEMIC' },
    bachelor: { key: 'bachelor', routerId: 'bachelor', active: true, icon: 'supervised_user_circle', name: 'Bachelor', order: 1, text: 'Bachelor', level: 'Undergraduate', type: 'ACADEMIC' },
    pre_master: { key: 'pre_master', routerId: 'pre_master', active: true, icon: 'supervised_user_circle', name: 'Pre Master', order: 2, text: 'Pre Master', level: 'Pre Master', type: 'ACADEMIC' },
    master: { key: 'master', routerId: 'master', active: true, icon: 'supervised_user_circle', name: 'Master', order: 3, text: 'Master', level: 'Graduate', type: 'ACADEMIC' },
    postgraduate: { key: 'postgraduate', routerId: 'postgraduate', active: true, icon: 'supervised_user_circle', name: 'Doctor or PhD', order: 4, text: 'Doctor or PhD', level: 'Graduate', type: 'ACADEMIC' },
}

export const paymentType = {
    cash: { key: 1, text: 'Cash' },
    wingOnline: { key: 2, text: 'Wing Online', note: "PAY WITH WING ONLINE" },
    wingMerchant: { key: 3, text: 'Wing Merchant', note: "PAY WITH WING MERCHANT PAYMENT" },
    abaBilling: { key: 4, text: 'ABA Billing', note: "PAY WITH ABA BILL PAYMENT" },
    acledaBilling: { key: 5, text: 'ACLEDA Billing', note: "PAY WITH ACLEDA BILL PAYMENT" },
}
export const paymentTypeAray = [
    { key: 1, text: 'Cash' },
    { key: 2, text: 'Wing Online', note: "PAY WITH WING ONLINE" },
    { key: 3, text: 'Wing Merchant', note: "PAY WITH WING MERCHANT PAYMENT" },
    { key: 4, text: 'ABA Billing', note: "PAY WITH ABA BILL PAYMENT" },
    { key: 5, text: 'ACLEDA Billing', note: "PAY WITH ACLEDA BILL PAYMENT" },
]

export const enrollmentTypes = {
    PSIS: { key: "PSIS", text: "PSIS Program" },
    institute: { key: "INSTITUTE", text: "Institute program" },
    academic: { key: "ACADEMIC", text: "Academic Program" },
};

export const recordStatus = {
    active: { key: 1, text: 'Active' },
    disables: { key: 2, text: 'Disabled' },
}

export const studentTypes = {
    pucStudent: { key: 1, text: "Student" },
    assign: { key: 2, text: "Assign to Academic Student" },
    transferStudent: { key: 3, text: "Transfer Student" },
};

export const admissionType = {
    psis: { key: 1, text: 'PSIS' },
    institute: { key: 2, text: 'Institute' },
    academic: { key: 3, text: 'Academic' },
}

export const enrollStatusObj = {
    pending: { key: 1, text: "Pending" },
    add: { key: 2, text: "Add" },
    change: { key: 3, text: "Changed" },
    drop: { key: 4, text: "Drop" },
    quit: { key: 5, text: "Quit" },
};
