export const APPS = {
  size: 50,
  settingSize: 100,
  smallsize: 15,
  limitSD: 2,
  limitSD5: 4,
}
export const APPS_SIZE = [
  { key: 10, text: '10' },
  { key: 30, text: '30' },
  { key: 60, text: '60' },
  { key: 100, text: '100' },
  { key: 1000, text: '1000' },
  { key: 5000, text: '5000' },
]

export const TEMPLATE_TYPES = {
  HS_CODE_TEMPLATE: { key: 'HS_CODE_TEMPLATE', name: "HS Code Template" }
}

export const MONTH_DATA = [
  { key: 91, kh: 'ត្រីមាស ទី១', name: 'Quarter', id: '91', order: 16 },
  { key: 92, kh: 'ឆមាស ទី១', name: 'Semester', id: '92', order: 15 },
  { key: 93, kh: 'រ.ប.ក ៩ខែ', name: 'Year', id: '93', order: 14 },
  { key: 94, kh: 'ឆ្នាំ', name: 'Year', id: '94', order: 13 },
  { key: 1, kh: 'មករា', name: 'January', id: '01', order: 12 },
  { key: 2, kh: 'កុម្ភះ', name: 'February', id: '02', order: 11 },
  { key: 3, kh: 'មិនា', name: 'March', id: '03', order: 10 },
  { key: 4, kh: 'មេសា', name: 'April', id: '04', order: 9 },
  { key: 5, kh: 'ឧសភា', name: 'May', id: '05', order: 8 },
  { key: 6, kh: 'មិថុនា', name: 'June', id: '06', order: 7 },
  { key: 7, kh: 'កក្កដា', name: 'July', id: '07', order: 6 },
  { key: 8, kh: 'សីហា', name: 'August', id: '08', order: 5 },
  { key: 9, kh: 'កញ្ញា', name: 'September', id: '09', order: 4 },
  { key: 10, kh: 'តុលា', name: 'October', id: '10', order: 3 },
  { key: 11, kh: 'វិច្ឆិកា', name: 'November', id: '11', order: 2 },
  { key: 12, kh: 'ធ្នូ', name: 'December', id: '12', order: 1 },
]

export const PARENT_PATH = [
  {
    key: 'my_files',
    name: 'បណ្ណសារដ្ឋាន',
    name_en: 'My Files',
    path: '/my_files'
  },
  {
    key: 'folders',
    name: 'បណ្ណសារដ្ឋាន',
    name_en: 'Folders',
    path: '/folders'
  }
]

export const FLOW_TYPE_OBJECT = {
  INCOMING: { key: 1, name_en: 'Incoming', name: 'ចរន្តឯកសារចូល' },
  INTERNAL: { key: 2, name_en: 'Internal', name: 'ចរន្តឯកសារផ្ទៃក្នុង' },
  OUTGOING: { key: 3, name_en: 'Outgoing', name: 'ចរន្តឯកសារចេញ' },
}

export const OFFICE_OR_OFFICER_OBJECT = {
  OFFICE: { key: 1, name_en: 'Office', name: 'ស្ថាប័នទទួលបន្ទុក' },
  OFFICER: { key: 2, name_en: 'Officer', name: 'មន្ត្រីរាជការ' },
}

export const PRIORITY_OBJECT = {
  NORMAL: { key: 1, name: 'ធម្មតា', name_en: 'Normal', icon: 'info' },
  URGENT: { key: 2, name: 'បន្ទាន់', name_en: 'Urgent', icon: 'warning' },
}
export const PRIORITY_OBJECT_ARR = Object.values(PRIORITY_OBJECT);


export const REPORT_PERIOD_OBJECT = {
  all: { key: 0.5, name: 'បង្ហាញទាំងអស់', name_en: 'all', route: 'all' },
  this_month: { key: 1, name: 'ខែនេះ', name_en: 'This month', route: 'this_month' },
  this_week: { key: 2, name: 'សប្តាហ៍នេះ', name_en: 'This week', route: 'this_week' },
  yesterday: { key: 3, name: 'ម្សិលមិញ', name_en: 'Yesterday', route: 'yesterday' },
  today: { key: 4, name: 'ថ្ងៃនេះ', name_en: 'Today', route: 'today' },
}

export const REPORT_PERIOD_OBJECT_ARRAY = Object.values(REPORT_PERIOD_OBJECT);

export const DOCUMENT_FEATURE = {
  signature: { key: 'signature', text: 'បានចុះហត្ថលេខា' },
  reject: { key: 'reject', text: 'មិនឯកភាព' },
  recent_documents: { key: 'recent_documents', text: 'ប្រវត្តិប្រើប្រាស់' },
  pinned_document: { key: 'pinned_document', text: 'ឯកសារទុកចំណាំ' },
}
export const DOCUMENT_FEATURE_ARRAY = Object.values(DOCUMENT_FEATURE)



export const DOCUMENT_NOTED_OBJECT = {
  all: { key: 0.5, name: 'កំណត់បង្ហាញទាំងអស់', name_en: 'All', route: 'all', color: '#fff' },
  hold: { key: 1, name: 'សេចក្តីព្រាង', name_en: 'Hold', route: 'hold', color: '#ffcc02' },
  released: { key: 2, name: 'ដាក់សំណើឯកភាព', name_en: 'Released', route: 'released', color: '#cc73e1' },
  approved: { key: 3, name: 'បានឯកភាព', name_en: 'Approved', route: 'approved', color: '#4bd964' },
  rejected: { key: 4, name: 'មិនឯកភាព', name_en: 'Rejected', route: 'rejected', color: '#ff3a30' },
  final: { key: 5, name: 'បិទបញ្ចប់', name_en: 'Final', route: 'final', color: '#007aff' },
}

export const DOCUMENT_NOTED_OBJECT_ARRAY = Object.values(DOCUMENT_NOTED_OBJECT);


export const DOCUMENT_ACTION_TYPE_OBJ = {
  REQUEST_FOR_APPROVAL: { key: 1, text: 'Request for approval', name: 'បានពិនិត្យ និងឯកភាព' },
  APPROVED: { key: 2, text: 'Approved', name: 'ចុះហត្ថលេខាឯកភាព' },
  REJECTED: { key: 3, text: 'Rejected', name: 'មិនឯកភាព' },
}


export const ACCOUNT_PERMISSION_OBJECT = {
  readOnly: { key: 1, name: 'បានតែមើលឯកសារ', name_en: 'Read Only', route: 'read-only', color: '#ffcc02' },
  canApproved: { key: 2, name: 'តម្រូវឲ្យចុះហត្ថលេខាឯកភាព', name_en: 'Approve', route: 'approve', color: '#4bd964' },
  canConfirm: { key: 3, name: 'ត្រួតពិនិត្យព័ត៌មានតែប៉ុណ្ណោះ', name_en: 'Confirm', route: 'confirm', color: '#007aff' },
}
export const ACCOUNT_PERMISSION_OBJECT_ARRAY = Object.values(ACCOUNT_PERMISSION_OBJECT);



export const WORKPLACE_FEATURES_OBJ = {
  all: { key: 'all', name: 'បង្ហាញទាំងអស់' },
  in_progress: { key: 'in_progress', name: 'កំពុងពិនិត្យនិងឯកភាព' },
  approved: { key: 'approved', name: 'បានឯកភាព' },
  void: { key: 'void', name: 'មោឃៈ' },
  done: { key: 'done', name: 'ឯកសារបានបិទបញ្ចប់' },
}
export const WORKPLACE_FEATURES_ARRAY = Object.values(WORKPLACE_FEATURES_OBJ)


export const DOCUMENT_TYPE_OBJECT = {
  MEMO: { key: 1, name: 'កំណត់បង្ហាញ', name_en: 'Memo', route: 'read-only', color: '#ffcc02' },
  RECEIVED_MEMO: { key: 2, name: 'យោងឯកសារចូល', name_en: 'Received Memo', route: 'approve', color: '#4bd964' },
}
export const DOCUMENT_TYPE_OBJECT_ARRAY = Object.values(DOCUMENT_TYPE_OBJECT);

export const BOOK_TYPE_OBJECT = {
  BOOK: { key: 1, name: 'សៀវភៅ', name_en: 'Books', color: '#4bd964' },
  AUDIOBOOKS: { key: 2, name: 'សៀវភៅជាសំឡេង', name_en: 'Audiobooks', color: '#007aff' },
}
export const BOOK_TYPE_OBJECT_ARRAY = Object.values(BOOK_TYPE_OBJECT);

export const PRICE_OPTION_OBJECT = {
  FREE: { key: 1, name: 'ឥតគិតថ្លៃ', name_en: 'Free' },
  FOR_SALE: { key: 2, name: 'ដាក់លក់', name_en: 'For Sale' },
}
export const PRICE_OPTION_OBJECT_ARRAY = Object.values(PRICE_OPTION_OBJECT);

export const LANGUAGE_OBJECT = {
  KHMER: { key: 1, name: 'ភាសាខ្មែរ', name_en: 'Khmer' },
  ENGLISH: { key: 2, name: 'ភាសាអង់គ្លេស', name_en: 'English' },
}

export const LANGUAGE_OBJECT_ARRAY = Object.values(LANGUAGE_OBJECT);

export const CATEGORY_OBJECT = {
  video: { key: 1, name: 'ប្រភេទវីដេអូ', name_en: 'Video Category', route: 'video-category', id: 'video-category', title: 'ប្រភេទវីដេអូ' },
  news: { key: 2, name: 'ប្រភេទព័ត៌មាន', name_en: 'News Category', route: 'news-category', id: 'news-category', title: 'ប្រភេទព័ត៌មាន' },
  article: { key:3, name: 'ប្រភេទអត្ថបទ', name_en: 'Articles Category', route: 'article-category', id: 'article-category', title: 'ប្រភេទអត្ថបទ' },
  quiz: { key:4, name: 'ប្រភេទកម្រងសំណួរ', name_en: 'Quiz Category', route: 'quiz-category', id: 'quiz-category', title: 'ប្រភេទកម្រងសំណួរ' },
}

export const SOURCE_OBJECT = {
  video: { key: 1, name: 'ប្រភពវីដេអូ', name_en: 'Video​ Source', route: 'video-source', id: 'video-source', title: 'ប្រភពវីដេអូ' },
  news: { key: 2, name: 'ប្រភពព័ត៌មាន', name_en: 'News Source', route: 'news-source', id: 'news-source', title: 'ប្រភពព័ត៌មាន' },
  article: { key:3, name: 'ប្រភពអត្ថបទ', name_en: 'Articles Source', route: 'article-source', id: 'article-source', title: 'ប្រភពអត្ថបទ' },
}

export const PLAYLIST_OBJECT = {
  video: { key: 1, name: 'កម្រងវីដេអូ', name_en: 'Video Playlist', route: 'video-playlist', id: 'video-playlist', title: 'កម្រងវីដេអូ' },
  news: { key: 2, name: 'កម្រងព័ត៌មាន', name_en: 'News Playlist', route: 'news-playlist', id: 'news-playlist', title: 'កម្រងព័ត៌មាន' },
  article: { key:3, name: 'កម្រងអត្ថបទ', name_en: 'Articles Playlist', route: 'article-playlist', id: 'article-playlist', title: 'កម្រងអត្ថបទ' },
}

export const CATEGORY_OBJECT_ARRAY = Object.values(CATEGORY_OBJECT);

export const ARTICLE_OBJECT = {
  videos: { key: 1, name: 'វីដេអូ', name_en: 'Video', route: 'videos', id: 'video', title: 'វីដេអូ' },
  news: { key: 2, name: 'ព័ត៌មាន', name_en: 'News', route: 'news', id: 'news', title: 'ព័ត៌មាន' },
  article: { key:3, name: 'អត្ថបទ', name_en: 'Articles', route: 'article', id: 'article', title: 'អត្ថបទ' },
  books: { key:4, name: 'សៀវភៅ', name_en: 'Books', route: 'books', id: 'books', title: 'សៀវភៅ' },
  quiz: { key:5, name: 'កម្រងសំណួរ', name_en: 'Quiz', route: 'quiz', id: 'quiz', title: 'សៀវភៅ' },
  leaderSpeech: { key: 6, name: 'អនុសាសន៍ថ្នាក់ដឹកនាំ', name_en: 'Leader Speech', route: 'leader-speech', id: 'leader-speech', title: 'អនុសាសន៍ថ្នាក់ដឹកនាំ' },
}
export const ARTICLE_OBJECT_ARRAY = Object.values(ARTICLE_OBJECT);

export const GENDERS = [
  { key: 1, text: 'Male',name:'ប្រុស' },
  { key: 2, text: 'Female',name:'ស្រី' },
  { key: 3, text: 'Monk',name:'ព្រះសង្ឃ' },
];
