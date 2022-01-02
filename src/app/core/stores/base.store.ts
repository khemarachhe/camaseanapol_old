import { DataService } from "./../services/data.service";
import { observable, computed, action, autorun } from "mobx";
import { Injectable } from "@angular/core";
import { combineLatest, Observable, Subscription } from "rxjs";
import { AngularFirestore, AngularFirestoreCollection } from "@angular/fire/compat/firestore";
import { AngularFireStorage } from "@angular/fire/compat/storage";
import { pushToArray, pushToObject, MappingService, orderBy } from "../services/mapping.service";
import { ConvertService, toUpperCase } from "../services/convert.service";

@Injectable({ providedIn: 'root' })
export class BaseStore {
  @observable public data = [];
  @observable public educationData = [];
  @observable public subjectScore = [];
  @observable public selectedGrade = null;
  @observable public selectedProgram = null;
  
  @observable public sessionShift = [];
  @observable public campusGroup = [];
  @observable public loading = false;
  @observable public config = null;
  @observable public process = false;
  @observable public empty = false;
  @observable public adding: boolean = false;

  @observable public done = false;
  @observable public fetch = false;
  @observable public lastVisible: any = new Date();

  @observable public templateItems: any[] = [];
  @observable public templateGroups: any[] = [];
  @observable public totalTemplateItems: 0;

  @observable public options: any[] = [];
  @observable public STRING_TOPIC: any[] = [];
  @observable public TOPIC_STRINGS: any[] = [];
  @observable public TOPIC_FILE: any[] = [];

  @observable public STRING_TOPIC_ANSWERS: any[] = [];
  @observable public WORD_BANK: any[] = [];

  @observable public programTermItems: any[] = [];
  @observable public fetching: boolean = false;


  selectedFiles: any;
  uploadFolder;
  uploads: any[];
  allPercentage: Observable<any>;
  files: Observable<any>;

  subscribeBaseData: Subscription = null;
  constructor(private ds: DataService,
    private storage: AngularFireStorage,
    private db: AngularFirestore,
  ) { }

  async fetchList(ref: any) {
    this.process = true;
    const docs = await ref.get().toPromise();
    const data = MappingService.pushToArray(docs)
    this.process = false;
    return data;
  }

  async fetchDoc(ref: any) {
    this.process = true;
    const doc = await ref.get().toPromise();
    const data = MappingService.pushToObject(doc)
    this.process = false;
    return data;
  }
  
  @action
  unsubscribe() {
    this.subscribeBaseData && this.subscribeBaseData.unsubscribe();
    this.options = [];
    this.data = [];
    this.WORD_BANK = [];
  }

  @action
  fetchData(ref: any, order?: string, callback?: (items: any[]) => void) {
    this.loading = true;
    this.subscribeBaseData && this.subscribeBaseData.unsubscribe()
    this.subscribeBaseData = ref.valueChanges().subscribe((docs) => {
      this.options = [];
      this.WORD_BANK = [];
      this.data = (order ? orderBy(docs, order) : docs).map((m, index) => ({ ...m, index: index + 1 }));
      this.empty = docs.length === 0;
      this.loading = false;
      callback && callback(this.data)
    })
  }

  subscribeEducationLevelBaseData: Subscription = null;
  @action
  fetchEducationLevelRef(ref: any, order?: string, callback?: (items: any[]) => void) {
    this.loading = true;
    this.subscribeEducationLevelBaseData && this.subscribeEducationLevelBaseData.unsubscribe()
    this.subscribeEducationLevelBaseData = ref.valueChanges().subscribe((docs) => {
      this.data = (order ? orderBy(docs, order) : docs).map((m, index) => ({ ...m, index: index + 1 }));
      this.empty = docs.length === 0;
      this.loading = false;
      callback && callback(this.data)
    })
  }

  subscribeEducationBaseData: Subscription = null;
  @action
  fetchEducationData(ref: any, order?: string, callback?: (items: any[]) => void) {
    this.loading = true;
    this.subscribeEducationBaseData && this.subscribeEducationBaseData.unsubscribe()
    this.subscribeEducationBaseData = ref.valueChanges().subscribe((docs) => {
      this.educationData = (order ? orderBy(docs, order) : docs).map((m, index) => ({ ...m, index: index + 1 }));
      this.empty = docs.length === 0;
      this.loading = false;
      callback && callback(this.data)
    })
  }


  @action
  fetchDataActive(ref: any) {
    this.loading = true;
    this.subscribeBaseData = ref.valueChanges().subscribe((docs) => {
      this.data = docs.filter(m => m.status && m.status.key === 1);
      this.empty = docs.length === 0;
      this.loading = false;
    })
  }

  @action
  fetchFilterCampus(ref: any, user) {
    this.loading = true;
    const { isAdmin, isAllCampus, campusKey } = user
    this.subscribeBaseData = ref.valueChanges().subscribe((docs) => {
      this.options = [];
      this.WORD_BANK = [];
      this.data = orderBy(docs, 'name');
      if (!isAdmin && !isAllCampus)
        this.data = this.data.filter(m => m.key === campusKey)
      this.empty = docs.length === 0;
      this.loading = false;
    })
  }

  @action
  fetchBuilding(ref: any) {
    this.loading = true;
    ref.valueChanges().subscribe(docs => {
      this.data = docs;
      this.campusGroup = MappingService.groupBy(docs, "campus.key", "campus.order");
      this.empty = docs.length === 0;
      this.loading = false;
    });
  }

  @action
  addNew(ref: any, item: any, callback) {
    this.process = true;
    ref.doc(item.key).set(item, { merge: true }).then(() => {
      this.process = false;
      callback(true, null);
    }).catch(error => {
      this.process = false;
      callback(false, error);
    })
  }

  @action
  deleteFile(collection, file) {
    const ext = file.split('.').pop()
    const name = file.split('.').slice(0, -1).join('.')
    // const path = `${collection}/${form.key}/photo/${filename}`;

    const fileRef = this.storage.ref(collection + '/' + file.key + '/photo' + file.filename);
    fileRef.delete()
    // const fileArray = this.filesize.map(f => ({ name: name + '_' + f.size + '.' + ext }))
    // for (const file of fileArray) {
    //   const resizeRef = this.storage.ref(collection + '/thumbs/' + file.name);
    //   resizeRef.delete()
    // }
  }

  @action
  async checkExistPhoneInEmployee(phoneNumber){
    this.process = true;
    const employeeDoc = await this.ds.dbRef().collection("employees", ref => ref.where("mobile_phone","==",phoneNumber)).get().toPromise()
    this.process = false;
    return !employeeDoc.empty ? true : false
  }

}
