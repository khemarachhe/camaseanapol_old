import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AngularFirestore, QueryFn } from '@angular/fire/compat/firestore';
import { ICategory, ICategoryLevel, IDepartment, IHeaderInformation, IInstitution, IManagementLevel, IOfficer, IPosition, IProvince, IRanking, ISettings, IUserPined } from 'src/app/core/interfaces/document/document.interface';
import firebase from 'firebase/compat/app';
import { IArticles, IAuthor, IBook, IGenres, ILeaderSpeech, IPublisher, ISlide } from 'src/app/core/interfaces/library.interface';
import { APPS, DOCUMENT_TYPE_OBJECT } from '../dummys/config';
import { docStatusObj, LIST_TYPE } from '../dummys/status';

@Injectable({
  providedIn: 'root'
})

export class DatabaseService {

  private messageSource = new BehaviorSubject<number>(0)
  currentMessage = this.messageSource.asObservable();

  private routeSource = new BehaviorSubject('')
  currentIDMessage = this.routeSource.asObservable();

  constructor(
    private db: AngularFirestore
  ) { }

  slideCollectionRef(ref?: QueryFn) {
    return this.db.collection<ISlide>('slides', ref)
  }

  slidesDataRef() {
    return this.db.collection<ISlide>('slides', ref => {
      let condition = ref.where('isDelete', '==', false).orderBy('nameKey')
      return condition;
    });
  }

  slidesRef(lastVisible?: ISlide) {
    return this.db.collection<ISlide>('slides', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  articleContentRef(ref?: QueryFn) {
    return this.db.collection('article_contents', ref)
  }

  articleContentDocRef(key) {
    return this.db.collection('articles').doc(key).collection('article_contents')
  }

  articlesCollectionRef(ref?: QueryFn) {
    return this.db.collection<IArticles>('articles', ref)
  }

  articlesDataRef(articleTypeKey: number) {
    return this.db.collection<IArticles>('articles', ref => {
      let condition = ref.where('isDelete', '==', false).where('article_type.key', '==', articleTypeKey).orderBy('nameKey')
      return condition;
    });
  }

  articlesRef(articleTypeKey: number, lastVisible?: IArticles) {
    return this.db.collection<IArticles>('articles', ref => {
      let condition = ref.where('isDelete', '==', false).where('article_type.key', '==', articleTypeKey)
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  leaderSpeechRef(lastVisible?: ILeaderSpeech) {
    return this.db.collection<ILeaderSpeech>('leader-speeches', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  leaderSpeechCollectionRef(ref?: QueryFn) {
    return this.db.collection<ILeaderSpeech>('leader-speeches', ref)
  }

  playlistCollectionRef(ref?: QueryFn) {
    return this.db.collection<IGenres>('library_playlists', ref)
  }

  playlistDataRef(categoryTypeKey: number) {
    return this.db.collection<IGenres>('library_playlists', ref => {
      let condition = ref.where('isDelete', '==', false).where('category_type.key', '==', categoryTypeKey).orderBy('nameKey')
      return condition;
    });
  }

  playlistRef(playlistTypeKey: number, lastVisible?: IGenres) {
    return this.db.collection<IGenres>('library_playlists', ref => {
      let condition = ref.where('isDelete', '==', false)
        .where('category_type.key', '==', playlistTypeKey)
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  chanelCollectionRef(ref?: QueryFn) {
    return this.db.collection<IGenres>('library_chanel', ref)
  }
  chanelDataRef(categoryTypeKey: number) {
    return this.db.collection<IGenres>('library_chanel', ref => {
      let condition = ref.where('isDelete', '==', false).where('category_type.key', '==', categoryTypeKey).orderBy('nameKey')
      return condition;
    });
  }
  chanelRef(chanelTypeKey: number, lastVisible?: IGenres) {
    return this.db.collection<IGenres>('library_chanel', ref => {
      let condition = ref.where('isDelete', '==', false).where('category_type.key', '==', chanelTypeKey)
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  categoryDataRef(categoryTypeKey: number) {
    return this.db.collection<ICategoryLevel>('library_category', ref => {
      let condition = ref.where('isDelete', '==', false).where('category_type.key', '==', categoryTypeKey)
      return condition.orderBy('node').orderBy('order');
    });
  }

  categoryCollectionRef(ref?: QueryFn) {
    return this.db.collection<ICategoryLevel>('library_category', ref);
  }

  newsCategoryCollectionRef(ref?: QueryFn) {
    return this.db.collection<ICategoryLevel>('news_category', ref);
  }

  genreCollectionRef(ref?: QueryFn) {
    return this.db.collection<IGenres>('genres', ref);
  }

  categoryListingRef(categoryTypeKey: number, lastVisible?: ICategoryLevel) {
    return this.db.collection<ICategoryLevel>('library_category', ref => {
      let condition = ref.where('isDelete', '==', false).where('category_type.key', '==', categoryTypeKey)
      if (lastVisible) {
        const { created_at } = lastVisible
        condition = condition.orderBy('created_at').startAfter(created_at).orderBy('node').orderBy('order')
      } else {
        condition = condition.orderBy('node').orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }


  booksCollectionRef(ref?: QueryFn) {
    return this.db.collection<IBook>('books', ref)
  }

  booksRef(bookTypeKey: number, lastVisible?: IBook) {
    return this.db.collection<IBook>('books', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (bookTypeKey) {
        condition = condition.where('book_type.key', '==', bookTypeKey)
      }
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  publishersCollectionRef(ref?: QueryFn) {
    return this.db.collection<IAuthor>('publishers', ref)
  }
  publishersDataRef() {
    return this.db.collection<IAuthor>('publishers', ref => {
      let condition = ref.where('isDelete', '==', false).orderBy('publisherId')
      return condition;
    });
  }
  publishersRef(lastVisible?: IPublisher) {
    return this.db.collection<IPublisher>('publishers', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { publisherId } = lastVisible
        condition = condition.orderBy('publisherId').startAfter(publisherId)
      } else {
        condition = condition.orderBy('publisherId')
      }
      return condition.limit(APPS.size);
    });
  }
  sectionsCollectionRef(ref?: QueryFn) {
    return this.db.collection<IGenres>('sections', ref)
  }

  sectionsDataRef() {
    return this.db.collection<IGenres>('sections', ref => {
      let condition = ref.where('isDelete', '==', false).orderBy('nameKey')
      return condition;
    });
  }

  sectionsRef(lastVisible?: IGenres) {
    return this.db.collection<IGenres>('sections', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { nameKey } = lastVisible
        condition = condition.orderBy('nameKey').startAfter(nameKey)
      } else {
        condition = condition.orderBy('nameKey')
      }
      return condition.limit(APPS.size);
    });
  }

  genresCollectionRef(ref?: QueryFn) {
    return this.db.collection<IGenres>('genres', ref)
  }
  genresDataRef() {
    return this.db.collection<IGenres>('genres', ref => {
      let condition = ref.where('isDelete', '==', false).orderBy('node').orderBy('index')
      return condition;
    });
  }

  genresRef(lastVisible?: IGenres) {
    // return this.db.collection<IGenres>('genres', ref => {
    //   let condition = ref.where('isDelete', '==', false)
    //   if (lastVisible) {
    //     const { nameKey } = lastVisible
    //     condition = condition.orderBy('nameKey').startAfter(nameKey)
    //   } else {
    //     condition = condition.orderBy('nameKey')
    //   }
    //   return condition.limit(APPS.size);
    // });

    return this.db.collection<IGenres>('genres', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { created_at } = lastVisible
        condition = condition.orderBy('created_at').startAfter(created_at).orderBy('node').orderBy('order')
      } else {
        condition = condition.orderBy('node').orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }

  authorsCollectionRef(ref?: QueryFn) {
    return this.db.collection<IAuthor>('authors', ref)
  }

  authorsDataRef() {
    return this.db.collection<IAuthor>('authors', ref => {
      let condition = ref.where('isDelete', '==', false).orderBy('authorId')
      return condition;
    });
  }

  authorsRef(lastVisible?: IAuthor) {
    return this.db.collection<IAuthor>('authors', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { authorId } = lastVisible
        condition = condition.orderBy('authorId').startAfter(authorId)
      } else {
        condition = condition.orderBy('authorId')
      }
      return condition.limit(APPS.size);
    });
  }

  settingsRef() {
    return this.db.collection('settings').doc<ISettings>('config')
  }

  fireFieldValue() {
    return firebase.firestore.FieldValue;
  }

  serverTimestamp() {
    return firebase.firestore.FieldValue.serverTimestamp()
  }

  displayFn(user: any): string {
    return user && user.name ? user.name : '';
  }

  displayFnName(user: any): string {
    if (user) {
      const { profile } = user;
      return profile && profile.last_name && profile.first_name ? profile.last_name + profile.first_name : '';
    }
  }

  userRef(ref?: QueryFn) {
    return this.db.collection('users', ref)
  }

  userPinedRef(uid: string, ref?: QueryFn) {
    return this.db.collection('users').doc(uid).collection<IUserPined>('pinned_docs', ref)
  }

  documentRef(ref?: QueryFn) {
    return this.db.collection('documents', ref)
  }

  notificationsRef(ref?: QueryFn) {
    return this.db.collection('notifications', ref)
  }


  documentCommentRef(keyDoc: any, ref?: QueryFn) {
    return this.db.collection('documents').doc(keyDoc).collection('documentComments', ref);
  }

  viewersRef(headerKey: string) {
    return this.documentHeaderRef().doc(headerKey).collection('viewers')
  }

  documentHeaderRef(ref?: QueryFn) {
    return this.db.collection('documents_header', ref)
  }

  documentStatisticRef(ref?: QueryFn) {
    return this.db.collection('documents_header_statistics', ref)
  }

  documentAccountPermissionRef(headerKey: string, ref?: QueryFn) {
    return this.db.collection('documents_header').doc(headerKey).collection('user_permission', ref)
  }

  documentAccountPermissionWorkplaceRef(headerKey: string, ref?: QueryFn) {
    return this.db.collection('documents_header').doc(headerKey).collection('user_permission_reports', ref)
  }

  replyDocumentRef(ref?: QueryFn) {
    return this.db.collection('documents_reply_reports', ref)
  }

  documentFileStreamRef(documentKey: string, ref?: QueryFn) {
    return this.db.collection('documents').doc(documentKey).collection('document_flow', ref)
  }

  headerDocumentRef(ref?: QueryFn) {
    return this.db.collection<IHeaderInformation>('documents_header', ref)
  }

  headerDocumentFileStreamRef(documentKey: string, ref?: QueryFn) {
    return this.db.collection('documents_header').doc(documentKey).collection('document_flow', ref)
  }

  headerDocumentOfficerCheckedRef(documentKey: string, ref?: QueryFn) {
    return this.db.collection('documents_header').doc(documentKey).collection('user_permission', ref)
  }

  headerDocumentMovementRef(ref?: QueryFn) {
    return this.db.collection('documents_header_movement', ref)
  }

  firestore() {
    return this.db.firestore
  }

  dbRef() {
    return this.db
  }

  createId() {
    return this.db.createId()
  }

  batch() {
    return this.db.firestore.batch()
  }


  //   @action documentListingRef(user: any, currentDepartment: IDepartment, listType: any) {
  //     let ref: any = documentHeaderRef()
  //     if (listType.key === LIST_TYPE.pinned_docs.key) {
  //         ref = usersRef().doc(user?.key).collection("pinned_docs").orderBy("created_at", "desc")
  //     } else if (listType.key === LIST_TYPE.recent_docs.key) {
  //         ref = usersRef().doc(user?.key).collection("recent_documents").orderBy("created_at", "desc")
  //     } else if (listType?.key === LIST_TYPE.signature_docs.key) {
  //         ref = documentHeaderRef().where("approvedByKeys", "array-contains", user?.key)
  //             .where("isDelete", "==", false).where("doc_status.key", ">=", docStatusObj.approvedByOffice.key);
  //     } else if (listType?.key === LIST_TYPE.agreed_docs.key) {
  //         ref = documentHeaderRef().where("peopleKeys", "array-contains", user?.key)
  //             .where("doc_status.key", ">=", currentDepartment?.ranking?.order)
  //             .orderBy("doc_status.key").orderBy('created_at', 'desc')
  //     } else if (listType?.key === LIST_TYPE.rejected_docs.key) {
  //         ref = documentHeaderRef().where("peopleKeys", "array-contains", user?.key)
  //             .where("doc_status.key", "==", docStatusObj.void.key).orderBy("created_at", "desc")
  //     }
  //     else if (listType?.key === LIST_TYPE.completed_doc.key) {
  //         ref = documentHeaderRef().where("peopleKeys", "array-contains", user?.key)
  //             .where("doc_status.key", "==", docStatusObj.final.key).orderBy("created_at", "desc")
  //     } else if (listType?.key === LIST_TYPE.already_approved_doc.key) {
  //         ref = documentHeaderRef().where("completedByKeys", "array-contains", user?.key).orderBy("created_at", "desc")
  //     } else if (listType?.key === LIST_TYPE.document_note.key) {
  //         ref = documentHeaderRef().where('peopleKeys', 'array-contains', user?.key)
  //             .where('doc_type.key', '==', DOCUMENT_TYPE_OBJECT.RECEIVED_MEMO.key)
  //             .orderBy('created_at', 'desc')
  //     }
  //     else if (listType?.key === LIST_TYPE.received_document.key) {
  //         ref = documentHeaderRef().where('receivedWorkplaceKeys', 'array-contains', user?.key).orderBy('created_at', 'desc')
  //     }
  //     else if (listType?.key === LIST_TYPE.urgent_docs.key) {
  //         ref = documentHeaderRef().where("peopleKeys", "array-contains", user?.key)
  //             .where("priority.key", "==", 2)
  //             .orderBy("doc_status.key")
  //             .orderBy("created_at", "desc")
  //     } else {
  //         ref = ref.orderBy("created_at", "desc")
  //     }
  //     return (ref)
  // }

  documentApprovalRef(uid: string, lastVisible: any, field: string, isReleased: boolean) {
    return this.db.collection('documents_header', ref => {
      let condition = ref
        .where("isDelete", "==", false)
        .where(field, "array-contains", uid)
      if (isReleased) {
        condition = condition.where('doc_status.key', '==', docStatusObj.released.key)
      } else {
        condition = condition.where('doc_status.key', '!=', docStatusObj.hold.key)
          .orderBy('doc_status.key')
      }
      if (lastVisible) {
        const { created_at } = lastVisible
        condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
      } else {
        condition = condition.orderBy('created_at', 'desc');
      }
      return condition.limit(APPS.size);
    });
  }

  documentListingRef(user: any, currentDepartment: any, listType: any, lastVisible: any) {
    switch (listType.key) {
      case LIST_TYPE.pinned_docs.key:

        return this.db.collection("users").doc(user.key).collection('pinned_docs', ref => {
          let condition = ref.orderBy('created_at', 'desc')
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.recent_docs.key:

        return this.db.collection("users").doc(user.key).collection('recent_documents', ref => {
          let condition = ref.orderBy('created_at', 'desc')
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.signature_docs.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("approvedByKeys", "array-contains", user?.key)
            // .where("doc_status.key", ">=", docStatusObj.approvedByOffice.key)
            .orderBy('created_at', 'desc')
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.agreed_docs.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("peopleKeys", "array-contains", user?.key)
            .where("doc_status.key", ">=", currentDepartment?.ranking?.order)
            .orderBy("doc_status.key")
            .orderBy('created_at', 'desc')
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.rejected_docs.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("peopleKeys", "array-contains", user?.key)
            .where("doc_status.key", "==", docStatusObj.void.key)
            .orderBy("created_at", "desc")
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.completed_doc.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("peopleKeys", "array-contains", user?.key)
            .where("doc_status.key", "==", docStatusObj.final.key)
            .orderBy("created_at", "desc")
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.already_approved_doc.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("completedByKeys", "array-contains", user?.key)
            .orderBy("created_at", "desc")
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.not_yet_approved_doc.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("approvedByKeys", "array-contains", user?.key)
            .orderBy("doc_status.key")
            .orderBy("created_at")
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.document_note.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where('peopleKeys', 'array-contains', user?.key)
            .where('doc_type.key', '==', DOCUMENT_TYPE_OBJECT.RECEIVED_MEMO.key)
            .orderBy('created_at', 'desc')
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.received_document.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where('receivedWorkplaceKeys', 'array-contains', user?.key)
            .orderBy('created_at', 'desc')
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      case LIST_TYPE.urgent_docs.key:

        return this.db.collection('documents_header', ref => {
          let condition = ref
            .where("isDelete", "==", false)
            .where("peopleKeys", "array-contains", user?.key)
            .where("priority.key", "==", 2)
            .orderBy("doc_status.key")
            .orderBy("created_at", "desc")
          if (lastVisible) {
            const { created_at } = lastVisible
            condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
          }
          return condition.limit(APPS.size);
        });

      default:
        break;
    }
    return this.db.collection('documents_header', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { created_at } = lastVisible
        condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
      }
      return condition.orderBy('node').orderBy('order').limit(APPS.size);
    });
  }

  departmentRef(lastVisible: any) {
    return this.db.collection<IDepartment>('department', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { created_at } = lastVisible
        condition = condition.orderBy('created_at', 'desc').startAfter(created_at)
      }
      return condition.orderBy('node').orderBy('order').limit(APPS.size);
    });
  }

  departmentFireRef(ref?: QueryFn) {
    return this.db.collection<IDepartment>('department', ref);
  }
  institutionFireRef(ref?: QueryFn) {
    return this.db.collection<any>('institution', ref);
  }


  companyFireRef(ref?: QueryFn) {
    return this.db.collection<any>('company', ref);
  }

  categoryNewsRef(lastVisible?: any, ref?: QueryFn,) {
    if (ref) {
      return this.db.collection<IRanking>('ranking', ref);
    }
    return this.db.collection<IRanking>('ranking', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('order').startAfter(order)
      } else {
        condition = condition.orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }


  rankingRef(lastVisible?: any) {
    return this.db.collection<IRanking>('ranking', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('order').startAfter(order)
      } else {
        condition = condition.orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }

  userAccountRef(lastVisible?: any) {
    return this.db.collection<IOfficer>('officers', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { officerIdNo } = lastVisible
        condition = condition.orderBy('officerIdNo').startAfter(officerIdNo)
      } else {
        condition = condition.orderBy('officerIdNo')
      }
      return condition.limit(APPS.size);
    });
  }

  officerRef(ref?: QueryFn) {
    return this.db.collection<IOfficer | any>('officers', ref)
  }

  officerPositionMovementRef(ref?: QueryFn) {
    return this.db.collection<IOfficer>('officers_position_movement', ref)
  }

  rankingFireRef(ref?: QueryFn) {
    return this.db.collection<IRanking>('ranking', ref);
  }

  managementLevelRef(lastVisible?: any) {
    return this.db.collection<IManagementLevel>('management_level', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('order').startAfter(order)
      } else {
        condition = condition.orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }

  managementLevelFireRef(ref?: QueryFn) {
    return this.db.collection<IManagementLevel>('management_level', ref);
  }

  positionFireRef(ref?: QueryFn) {
    return this.db.collection<IPosition>('positions', ref);
  }

  categoryFireRef(ref?: QueryFn) {
    return this.db.collection<ICategory>('category', ref);
  }
  categoryRef(lastVisible?: any) {
    return this.db.collection<ICategory>('category', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('order').startAfter(order)
      } else {
        condition = condition.orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }

  positionRef(lastVisible?: any) {
    return this.db.collection<IPosition>('positions', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('order').startAfter(order)
      } else {
        condition = condition.orderBy('order')
      }
      return condition.limit(APPS.size);
    });
  }

  institutionRef(lastVisible?: any) {
    return this.db.collection<IInstitution>('institution', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('name').startAfter(order)
      } else {
        condition = condition.orderBy('name')
      }
      return condition.limit(APPS.size);
    })
  }

  provinceRef(lastVisible?: any) {
    return this.db.collection<IProvince>('province', ref => {
      let condition = ref.where('isDelete', '==', false)
      if (lastVisible) {
        const { order } = lastVisible
        condition = condition.orderBy('name').startAfter(order)
      } else {
        condition = condition.orderBy('name')
      }
      return condition.limit(APPS.size);
    })
  }
}
