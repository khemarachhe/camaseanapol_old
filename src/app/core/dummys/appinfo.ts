export const APP_NAME = {
    MOJ: {
        key: 'moj',
        name: 'ក្រសួងយុត្តិធម៌',
        logo: './assets/images/moj.jpeg',
        name_en: 'Ministry of Justice',
        copy_right: 'ដោយក្រសួងយុត្តិធម៌​ នៃព្រះរាជាណាចក្រកម្ពុជា'
    },
    NACD: {
        key: 'nacd',
        name: 'អាជ្ញាធរជាតិប្រយុទ្ធប្រឆាំងគ្រឿងញៀន',
        logo: './assets/images/logo (3).png',
        name_en: 'National Authority for Combating Drugs',
        copy_right: 'ដោយអាជ្ញាធរជាតិប្រយុទ្ធប្រឆាំងគ្រឿងញៀន'
    },
    GDI: {
        key: 'gdi',
        name: 'អគ្គនាយកដ្ឋានអន្តោប្រវេសន៍',
        logo: './assets/images/GDI_Logo.png',
        name_en: 'General Department of Immigration',
        copy_right: 'អគ្គនាយកដ្ឋានអន្តោប្រវេសន៍'
    },
    CYCPP: {
        key: 'cycpp',
        name: 'យុវជនគណបក្សប្រជាជនកម្ពុជាថ្នាក់កណ្តាល',
        logo: './assets/images/CYCPP.png',
        name_en: 'Central Youth CPP',
        copy_right: 'យុវជនគណបក្សប្រជាជនកម្ពុជាថ្នាក់កណ្តាល'
    },
}

export const PHOTO_LIB = {
    EMPTY: 'https://firebasestorage.googleapis.com/v0/b/sysanotta.appspot.com/o/no_image.svg?alt=media&token=f25af902-6c62-47e6-bdf3-48e3b0c6fe8c',
    EMPTY_PHOTO: 'https://firebasestorage.googleapis.com/v0/b/ecpp-auxswot.appspot.com/o/photo%2Fempty_image.jpeg?alt=media&token=53a1095a-e2f4-48e7-930f-ded6be1eecc8',
    EMPTY_AVATAR: 'https://firebasestorage.googleapis.com/v0/b/school-link-bb0e9.appspot.com/o/avatar_chat%2Fno_avatar.jpeg?alt=media&token=d1254692-33c5-41d4-80a1-d1f6040c217c',
    EMPTY_COVER: '/src/assets/images/GDI-Doc-Cover-2.jpg',
    EMPTY_FILE_AVATAR: {
        downloadURL: `https://firebasestorage.googleapis.com/v0/b/drug-library.appspot.com/o/files%2FxmjsFP2cBN2y291M7Jhbno_avatar%20(2).jpeg?alt=media&token=d2fef168-c181-494a-93b6-8ecb824d85d0`,
        downloadUrl: `https://firebasestorage.googleapis.com/v0/b/drug-library.appspot.com/o/files%2FxmjsFP2cBN2y291M7Jhbno_avatar%20(2).jpeg?alt=media&token=d2fef168-c181-494a-93b6-8ecb824d85d0`,
        fileSize: 7455,
        fileType: `image/jpeg`,
        filename: `/files/xmjsFP2cBN2y291M7Jhbno_avatar (2).jpeg`,
        name: `no_avatar (2).jpeg`,
        type: `image`,
        key: `empty_avatar`
    }
}

export const STATUS_OBJ = {
    DISABLED: { key: -2, text: 'Disabled' },
    DELETED: { key: -1, text: 'Deleted' },
    ACTIVE: { key: 1, text: 'Active' },
    PENDING: { key: 2, text: 'Pending' },
    COMPLETED: { key: 3, text: 'Completed' },
}

export const DEPARTMENT_STATUS_OBJ = {
    GENERAL_DEPARTMENT: { key: 1, name: 'General Department' },
    DEPARTMENT: { key: 2, name: 'Department' },
}


export const HEADER_INFORMATION_TYPE_OBJ = {
    SEND_TO: { key: 1, name: 'Send To', color: '#007aff' },
    SEND_FROM: { key: 2, name: 'Send From', color: '#cc73e1' },
    CARBON_COPY: { key: 3, name: 'Carbon Copy', color: '#00c853' },
    BLIND_CARBON_COPY: { key: 4, name: 'Blind Carbon Copy', color: '#f1c40f' },
}



export const header = {
    ContentSummary: { key: 1, name: 'សង្ខេបខ្លឹមសារ', nameEn: 'Content Summary' },
    OfInstitution: { key: 2, name: 'របស់ស្ថាប័ន', nameEn: 'Of the Institution' },
    ReferenceLetter: { key: 3, name: 'យោងលិខិត', nameEn: 'Reference letter' },
    References: { key: 4, name: 'យោង', nameEn: 'References' },
    Subject: { key: 5, name: 'កម្មវត្ថុ', nameEn: 'Subject' },
}

export const DocType = {
    header: { key: 1, name: 'ក្បាលឯកសារ', nameEn: 'Header' },
    body: { key: 2, name: 'ខ្លឹមសារឯកសារ', nameEn: 'Body' },
    footer: { key: 3, name: 'បាតកថាឯកសារ', nameEn: 'Footer' },
}

export const headerDocItem = [
    { key: 0, type: 'Header', name: 'មាតិកា', nameEn: 'Content', placeholder: 'បញ្ចូលមាតិកា.....', icon: 'list_alt' },
    { key: 1, type: 'Header', name: 'សង្ខេបខ្លឹមសារ', nameEn: 'Content Summary', icon: 'app_registration', placeholder: 'បញ្ចូលសង្ខេបខ្លឹមសារ.....' },
    { key: 2, type: 'Header', name: 'យោងលិខិត', nameEn: 'Reference letter', icon: 'drive_file_rename_outline', placeholder: 'បញ្ចូលយោងលិខិត.....' },
    { key: 3, type: 'Header', name: 'យោង', nameEn: 'References', icon: 'design_services', placeholder: 'បញ្ចូលយោង.....' },
    { key: 4, type: 'Header', name: 'កម្មវត្ថុ', nameEn: 'Subject', icon: 'plumbing', placeholder: 'បញ្ចូលកម្មវត្ថុ.....' },
    { key: 5, type: 'Header', name: 'ករណី', nameEn: 'Case', icon: 'brush', placeholder: 'បញ្ចូលករណី.....' },
    { key: 6, type: 'Header', name: 'របស់ស្ថាប័ន', nameEn: 'Of the Institution', icon: 'spoke', placeholder: 'បញ្ចូលរបស់ស្ថាប័ន.....' },
]



export const bodyDocItem = [
    // { key: 7, type: 'Body', name: 'ប្រអប់ស្នើសុំមតិ', nameEn: 'Opinion of the Deputy Director of the Office', icon: 'auto_fix_high', placeholder: 'បញ្ចូលមតិនាយករងការិយាល័យ.....' },
    { key: 8, type: 'Body', name: 'មតិ និងកន្លែងទទួលអនុវត្ត', nameEn: 'Departmental opinion', icon: 'auto_awesome', placeholder: 'បញ្ចូលមតិនាយកដ្ឋាន.....' },
    // { key: 9, type: 'Body', name: 'ស្ថាប័នស្នើសុំ', nameEn: 'Requesting Institution', icon: 'edit_road', placeholder: 'បញ្ចូលស្ថាប័នស្នើសុំ.....' },
    // { key: 10, type: 'Body', name: 'ប្រអប់ស្នើសុំមតិ', nameEn: 'Section', placeholder: 'បញ្ចូលស្នើសុំមាតិតាមផ្នែក.....', icon: 'grid_view' },
    { key: 11, type: 'Body', name: 'មាតិកា', nameEn: 'Content', placeholder: 'បញ្ចូលមាតិកា.....', icon: 'list_alt' },
    // { key: 12, type: 'Body', name: 'ជូនដំណឹងទៅ', nameEn: 'Content', placeholder: 'បញ្ចូលសំណើទៅ.....', icon: 'info' },
]

export const footerDocItem = [
    { key: 13, type: 'Footer', name: 'ហត្ថលេខា', nameEn: 'Signature Box', placeholder: 'បញ្ចូលហត្ថលេខា.....', icon: 'gesture' },
    { key: 14, type: 'Footer', name: 'ប្រអប់ហត្ថលេខា', nameEn: 'Signature', placeholder: 'បញ្ចូលប្រអប់ហត្ថលេខា.....', icon: 'draw' },
    { key: 15, type: 'Footer', name: 'ប្រអប់កាលបរិឆ្ឆេទ', nameEn: 'Date Box', placeholder: 'បញ្ចូលប្រអប់កាលបរិឆ្ឆេទ.....', icon: 'date_range' },
    { key: 16, type: 'Footer', name: 'មាតិកា', nameEn: 'Content', placeholder: 'បញ្ចូលមាតិកា.....', icon: 'list_alt' },
]

export type ImageSizeType = '200' | '400' | '680' | '720' | '1024' | '1280' | '1920'


export const editorItem = [
    { key: 1, type: 'title', name: 'ចំណងជើង', nameEn: 'Title', icon: 'title', placeholder: 'បញ្ចូលចំណងជើង.....' },
    { key: 2, type: 'content', name: 'មាតិកា', nameEn: 'Content', icon: 'list_alt', placeholder: 'បញ្ចូលមាតិកា.....' },
    { key: 3, type: 'pictures', name: 'រូបភាព', nameEn: 'Picture', icon: 'image', placeholder: 'បញ្ចូលរូបភាព.....' },
    { key: 4, type: 'file', name: 'ឯកសារ', nameEn: 'File', icon: 'file_present', placeholder: 'បញ្ចូលឯកសារ.....' },
    { key: 5, type: 'video', name: 'វីដេអូ', nameEn: 'Video', icon: 'videocam', placeholder: 'បញ្ចូលវីដេអូ.....' },
    { key: 6, type: 'sound', name: 'សំឡេង', nameEn: 'Sound', icon: 'volume_up', placeholder: 'បញ្ចូលសំឡេង.....' },
    { key: 7, type: 'remark', name: 'ចំណាំ', nameEn: 'Remark', icon: 'library_books', placeholder: 'បញ្ចូលចំណាំ.....' },
]