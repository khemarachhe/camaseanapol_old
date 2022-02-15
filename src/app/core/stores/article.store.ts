import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { action, observable, } from 'mobx';
import { Subscription } from 'rxjs';
import { orderBy, pushToArray, pushToObject } from 'src/app/services/convert.service';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { APPS } from '../dummys/config';
import { IComment } from '../interfaces/document/document.interface';
import { IArticles } from '../interfaces/library.interface';
import { DatabaseService } from '../services/database.service';
// import { APPS } from 'src/app/dummy/config';
// import { IComment } from 'src/app/interfaces/document/document.interface';
// import { IArticles } from 'src/app/interfaces/library.interface';
// import { orderBy, pushToArray, pushToObject } from 'src/app/shared/services/convert.service';
// import { DatabaseService } from 'src/app/shared/services/database.service';
// import { FireStorageService } from 'src/app/shared/services/fireStorage.service';

@Injectable({ providedIn: 'root' })
export class ArticleStore {

  @observable data: IArticles[] = [];
  @observable currentPlaylistData: IArticles[] = [];
  @observable currentData: IArticles = null;
  @observable process: boolean = false;
  @observable loading: boolean = true;
  @observable empty: boolean = false;
  @observable lastVisible: IArticles = null;
  @observable lastVisiblePlaylist: IArticles = null;
  @observable done: boolean = false;
  @observable fetching: boolean = false;

  @observable fetchDataRef: Subscription = null;
  @observable fetchPlaylistRef: Subscription = null;
  @observable officers: IArticles[] = [];
  @observable documentSections: any[] = [];
  @observable selectedArticle: IArticles = null;
  @observable articleContents: any = null;
  @observable articleCommentsData: any[] = [];
  @observable articleCommentsHeaderData: any[] = [];
  @observable articleCommentsChildData: any[] = [];
  @observable loadingComment: boolean = true;

  constructor(
    private afs: AngularFirestore,
    private ds: DatabaseService,
    private storageService: FireStorageService,
  ) { }

  @action
  documentSubscribe() {
    this.fetchArticleRef && this.fetchArticleRef.unsubscribe()
  }

  @observable fetchArticleRef: Subscription = null;
  @action
  async fetchArticle(key: string, callback: (contents: any) => void) {
    const docs = await this.ds.articlesCollectionRef().doc(key).get().toPromise();
    this.selectedArticle = pushToObject(docs);
    const content = pushToArray(await this.ds.articleContentDocRef(key).get().toPromise());
    this.articleContents = orderBy(content, 'page_key');
    callback && callback(this.articleContents);
    // this.fetchArticleRef = this.ds.articleContentDocRef(key).valueChanges().subscribe(doc => {
    //     this.articleContents = doc;
    //     callback && callback(this.articleContents)
    // })
  }

  @action
  fetchCurrentPlaylist(playlist: any) {
    this.loading = true;
    this.lastVisiblePlaylist = this.selectedArticle;
    this.ds.articlesCollectionRef(ref => {
      let condition = ref.where('isDelete', '==', false)
        .where('playlist.key', '==', playlist.key)
        .orderBy('created_at', "desc")
      // if(this.lastVisiblePlaylist){
      //   const { created_at } = this.lastVisiblePlaylist
      //   condition = condition.startAfter(created_at)
      // }
      return condition.limit(10);
    }).get().toPromise().then((docs) => {
      this.currentPlaylistData = pushToArray(docs);
      this.loading = false;
      if (this.currentPlaylistData.length >= 10) {
        this.lastVisiblePlaylist = this.currentPlaylistData[this.currentPlaylistData.length - 1];
        this.done = false;
      } else {
        this.done = true;
        this.lastVisiblePlaylist = null;
      }
      this.fetching = false;
    })
  }

  @action
  fetchMoreCurrentPlaylist(playlist: any) {
    if (!this.lastVisiblePlaylist || this.fetching || this.done) return;
    this.fetching = true;
    this.ds.articlesCollectionRef(ref => {
      let condition = ref.where('isDelete', '==', false)
        .where('playlist.key', '==', playlist.key)
        .orderBy('created_at', "desc")
      if (this.lastVisiblePlaylist) {
        const { created_at } = this.lastVisiblePlaylist
        condition = condition.startAfter(created_at)
      }
      return condition.limit(10);

    }).get().toPromise().then((docs) => {
      const items = pushToArray(docs) as IArticles[];
      if (items.length >= 10) {
        this.lastVisiblePlaylist = items[items.length - 1];
        this.done = false;
      } else {
        this.done = true;
        this.lastVisiblePlaylist = null;
      }
      this.currentPlaylistData = this.currentPlaylistData.concat(
        items.map((m, index) => ({ ...m, index: index + 1 }))
      );
      this.fetching = false;
    }).catch((e) => {
      console.log(e)
      this.fetching = false;
    });
  }

  @action
  async fetchCategory(categoryTypeKey: number) {
    const items = await this.ds.categoryDataRef(categoryTypeKey).get().toPromise();
    return pushToArray(items)
  }

  @action
  async fetchPlaylist(categoryTypeKey: number) {
    const items = await this.ds.playlistDataRef(categoryTypeKey).get().toPromise();
    return pushToArray(items)
  }

  @action
  async fetchChanel(categoryTypeKey: number) {
    const items = await this.ds.chanelDataRef(categoryTypeKey).get().toPromise();
    return pushToArray(items)
  }

  @action
  async fetchChanelByKey(key: string) {
    const items = await this.ds.chanelCollectionRef().doc(key).get().toPromise();
    return pushToObject(items)
  }

  @action
  checkExist(articleTypeKey: number, nameKey: any, field: string) {
    return this.ds.articlesCollectionRef(ref => ref.where('isDelete', '==', false).where('article_type.key', '==', articleTypeKey).where(field, '==', nameKey));
  }

  @action
  async save(item: IArticles, callback: (status: boolean, error: string) => void) {
    this.process = true;
    const batch = this.ds.batch();
    batch.set(this.ds.articlesCollectionRef().doc(item.key).ref, item, { merge: true })
    batch.commit().then(() => {
      callback(true, null)
    }).catch(error => {
      callback(false, error)
      console.log('error', error);
      
    }).finally(() => {
      this.process = false;
    })
  }

  @action
  addArticleContentDocument(data: any, callback: (status: boolean, error: string) => void) {
    const batch = this.ds.batch();
    data.map((m: any) => {
      batch.set(this.ds.articleContentDocRef(m.parentKey).doc(m.key).ref, m, { merge: true })
    })
    batch.commit().then(() => {
      callback(true, null)
    }).catch(error => {
      callback(false, error)
    }).finally(() => {
      this.process = false;
    })
  }

  @action
  deleteArticleContentDocument(data: any, callback: (status: boolean, error: string) => void) {
    const batch = this.ds.batch();
    batch.delete(this.ds.articleContentDocRef(data.parentKey).doc(data.key).ref)
    batch.commit().then(() => {
      callback(true, null)
    }).catch(error => {
      callback(false, error)
    }).finally(() => {
      this.process = false;
    })
  }

  @action
  unsubscribe(): void {
    this.fetchDataRef && this.fetchDataRef.unsubscribe();
  }

  @action
  fetchData(articleTypeKey: number) {
    this.loading = true;
    this.lastVisible = null;
    this.fetchDataRef = this.ds.articlesRef(articleTypeKey, this.lastVisible).valueChanges().subscribe((docs) => {
      this.data = docs.map((m, index) => ({ ...m, index: index + 1 }));
      this.loading = false;
      this.empty = docs.length === 0;
      if (docs.length >= APPS.size) {
        this.lastVisible = docs[docs.length - 1];
        this.done = false;
      } else {
        this.done = true;
        this.lastVisible = null;
      }
      this.empty = docs.length === 0;
      this.fetching = false;
    })
  }

  @action
  fetchDataCallback(articleTypeKey: number, callback: (status: boolean, error: string, data: Array<any>) => void) {
    this.loading = true;
    this.fetchDataRef = this.ds.articlesRef(articleTypeKey, this.lastVisible).valueChanges().subscribe((docs) => {
      this.loading = false;
      const data = docs.map((m, index) => ({ ...m, index: index + 1 }));
      callback(false, null, data);
    })
  }

  @action
  fetch1DataCallback(key: string, callback: (status: boolean, error: string, data: any) => void) {
    this.loading = true;
    this.fetchDataRef = this.ds.articlesCollectionRef().doc(key).valueChanges().subscribe((docs) => {
      this.loading = false;
      callback(false, null, docs);
    })
  }

  @action
  fetchDataFromChannelCallback(key: string, callback: (status: boolean, error: string, data: any) => void) {
    this.loading = true;
    this.fetchDataRef = this.ds.articlesCollectionRef(ref => {
      let condition = ref.where('chanel.key', '==', key).where('isDelete', '==', false);
      return condition;
    }).valueChanges().subscribe((docs) => {
      this.loading = false;
      callback(false, null, docs);
    })
  }

  @action
  async fetchMore(articleTypeKey: number): Promise<void> {
    if (!this.lastVisible || this.fetching || this.done) return;
    this.fetching = true;
    const data = await this.ds
      .articlesRef(articleTypeKey, this.lastVisible)
      .get()
      .toPromise();
    const items = pushToArray(data) as IArticles[];
    if (items.length >= APPS.size) {
      this.lastVisible = items[items.length - 1];
      this.done = false;
    } else {
      this.done = true;
      this.lastVisible = null;
    }
    this.data = this.data.concat(
      items.map((m, index) => ({ ...m, index: index + 1 }))
    );
    this.fetching = false;
  }


  @observable fetchCommentRef: Subscription = null;
  @action
  fetchComment(doc_key: string, callback?) {
    try {
      this.fetchCommentRef && this.fetchCommentRef.unsubscribe()
      this.fetchCommentRef = this.ds.articlesCollectionRef().doc(doc_key).collection('comments', ref => ref.where('status.key', '==', 1))
        .valueChanges().subscribe(data => {
          this.articleCommentsData = orderBy(data, 'created_at');
          this.articleCommentsHeaderData = this.articleCommentsData.filter(f => f.isHeader === true);
          this.articleCommentsChildData = this.articleCommentsData.filter(f => f.isHeader === false);
          callback && callback(this.articleCommentsData)
          this.loadingComment = false;
        })
    } catch (e) {
      console.log(e)
      this.loadingComment = false;
    }

  }


  @action
  async onComment(doc_key: string | null, commentData: IComment, selectedFile, callback) {
    this.process = true
    const batch = this.ds.batch();

    const fileData = await this.storageService.upload(selectedFile);
    if (fileData && fileData.length > 0) {
      commentData.files = fileData
    }
    const ref = this.ds.articlesCollectionRef().doc(doc_key).collection('comments').doc(commentData?.key).ref
    // const headerRef = commentData?.headerKey ? documentHeaderRef().doc(this.selectedDocument?.key).collection('documentComments').doc(commentData?.headerKey) : null
    //   const uploadedFiles = await uploadMultiFile(commentData.files)
    //   this.comments = this.comments.concat(commentData)
    //   commentData.files = uploadedFiles
    commentData.hasSent = true
    // if(headerRef){
    //   batch.update(headerRef,{
    //     page_key: commentData.page_key
    //   })
    // }
    batch.set(ref, commentData)
    batch.commit().then(() => {
      callback(true)
    }).catch(error => {
      callback(false)
    }).finally(() => {
      this.process = false
    })
  }

  @observable dataSearch: IArticles[] = [];
  @observable lastVisibleSearch: IArticles = null;
  @observable fetchSearchRef: Subscription = null;
  @observable noMoreResult: boolean = false;

  @action
  fetchSearch(keyword: string, articleTypeKey: number) {
    keyword = keyword.toUpperCase();
    this.noMoreResult = false;
    this.fetching = true;
    this.lastVisibleSearch = null;
    this.fetchSearchRef = this.ds.articlesCollectionRef(ref => {
      let condition = ref.where('isDelete', '==', false)
        .where('article_type.key', '==', articleTypeKey)
        .where('keyword', 'array-contains', keyword)
        .orderBy('nameKey', 'asc')
      return condition.limit(APPS.size);
    }).valueChanges().subscribe((docs) => {
      this.dataSearch = docs.map((m, index) => ({ ...m, index: index + 1 }));
      this.fetching = false;
      if (docs.length >= APPS.size) {
        this.lastVisibleSearch = docs[docs.length - 1];
      } else {
        this.noMoreResult = true;
        this.lastVisibleSearch = null;
      }
      this.fetching = false;
    })
  }

  @action
  async fetchMoreSearch(keyword: string, articleTypeKey: number) {
    if (!this.lastVisibleSearch || this.fetching) return;
    this.fetchSearchRef.unsubscribe();
    keyword = keyword.toUpperCase();
    this.fetching = true;

    const data = await this.ds.articlesCollectionRef(ref => {
      let condition = ref.where('isDelete', '==', false)
        .where('article_type.key', '==', articleTypeKey)
        .where('keyword', 'array-contains', keyword)
        .orderBy('nameKey', 'asc')

      if (this.lastVisibleSearch) {
        const { nameKey } = this.lastVisibleSearch;
        condition = condition.startAfter(nameKey)
      }

      return condition.limit(APPS.size);
    }).get().toPromise()

    const items = pushToArray(data) as IArticles[];
    if (items.length >= APPS.size) {
      this.lastVisibleSearch = items[items.length - 1];
    } else {
      this.noMoreResult = true;
      this.lastVisibleSearch = null;
    }
    this.dataSearch = this.dataSearch.concat(
      items.map((m, index) => ({ ...m, index: index + 1 }))
    )
    this.fetching = false;
  }

  @action
  async deleteDocFromCollection(articleTypeKey: string) {
    try {
      const result = pushToArray(await this.ds.articlesCollectionRef(ref => {
        let condition = ref.where('article_type.key', '==', articleTypeKey);
        return condition;
      }).get().toPromise());

      Promise.all(result.map(async (item) => {
        await this.ds.articlesCollectionRef().doc(item.key).delete();
      }));
    } catch (error) {
      console.log(error)
    }
  }

}
