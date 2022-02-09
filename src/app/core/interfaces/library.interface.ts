export interface IAuthor {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: any;
  updated_by?: any;
  updated_at?: any;
  deleted_by?: any;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];

  email: string;
  address: string;
  phoneNumber: string;
  shortDescription: string;
  authorId: string;
  first_name: string;
  last_name: string;
  first_name_en: string;
  last_name_en: string;

  displayName: string;
  nameKey: string;
  file?: any;

  isAdmin: boolean;
  total_notify?: any;
  total_inbox_notify?: any;
  total_notify_read?: any;
  total_inbox_notify_read?: any;
}

export interface IPublisher {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: any;
  updated_by?: any;
  updated_at?: any;
  deleted_by?: any;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];

  email: string;
  phoneNumber: string;
  address: string;
  shortDescription: string;
  publisherId: string;
  kh_name: string;
  en_name: string;
  file?: any;
}

export interface IGenres {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: any;
  updated_by?: any;
  updated_at?: any;
  deleted_by?: any;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];

  name: string;
  name_en?: string;
  description: string;
  nameKey: string;
  file?: any;
  cover?: any;
  category_type?: any;

  index?: number;
  level?: any;
  node?: any;
  order?: any;
  parent?: any;
  totalChild?: any;
  path?: any;
  subOfWorkplace?: any;
}

export interface ISlide {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: any;
  updated_by?: any;
  updated_at?: any;
  deleted_by?: any;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];

  name: string;
  description: string;
  nameKey: string;
  file?: any;
  category_type?: any;
  source: any;
  router: any;
}
export interface IBook {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: any;
  updated_by?: any;
  updated_at?: any;
  deleted_by?: any;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];

  book_type: any;
  code: string;
  name: string;
  nameKey: string;
  cover?: any;
  files?: any[];
  author: any;
  publisher: any;
  priceOption: any;
  price: number;
  genres: any[];
  sections: any[];
  language: any;
  publishDate: any;
  length: number;
  words: number;
  shortDescription: string;
  description: string;
  hashtag: string[];
  genresKey: string[];
  sectionsKey: string[];
  audios: any[];
  isHomePage: boolean;
  priority_pageKey: number;
}


export interface IArticles {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: string;
  updated_by?: string;
  updated_at?: any;
  deleted_by?: string;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];
  article_type: any;
  category_type: any;

  name: string;
  nameKey: string;
  file?: any;
  cover: any;
  description: string;
  youtubeId: string;
  youtube: string;
  youtubeThumbnail: any;
  chanel: any;
  category: any;
  department: any;
  playlist: any;
  hashtag: string[];
}

export interface ILeaderSpeech {
  key: string;
  status: any;
  isDelete: boolean;
  created_at: any;
  created_by: string;
  updated_by?: string;
  updated_at?: any;
  deleted_by?: string;
  deleted_at?: any;
  date_key?: any;
  page_key?: any;
  keyword: string[];

  name: string;
  nameKey: string;
  file?: any;
  cover: any;
  position: string;
  description: string;
  youtubeId: string;
  youtube: string;
  isHome: boolean;
}
