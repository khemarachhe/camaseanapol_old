import { action, observable } from 'mobx';
import { Injectable, NgZone } from '@angular/core';
import { DataService } from '../services/data.service';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable, Subscription } from 'rxjs';
import { orderBy, sortBy } from '../services/mapping.service';
import { pushToArray } from 'src/app/services/mapping.service';

@Injectable({ providedIn: 'root' })
export class AudiencesStore {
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
    private db: AngularFirestore,
  ) { }

  @action
  unsubscribe() {
    this.subscribeBaseData && this.subscribeBaseData.unsubscribe();
    this.options = [];
    this.data = [];
    this.WORD_BANK = [];
  }

  @action
  fetchData(profile, queryParams, callback?: (items: any[]) => void) {
    this.loading = true;

    const { memberKey } = queryParams;

    if (memberKey) {

      const { role, key } = profile;

      this.subscribeBaseData && this.subscribeBaseData.unsubscribe()
      let ref = null

      if (role.key === 0) {
        ref = this.ds.audiencesDBRef(ref => ref
          .where("status.key", "==", 1)
          .where('member.key', '==', memberKey)
        )
      }

      if (role.key === -2 || role.key > 0) {
        ref = this.ds.audiencesDBRef(ref => ref
          .where("status.key", "==", 1)
          .where('member.key', '==', memberKey)
          // .where('create_by', '==', key)
        )
      }

      this.subscribeBaseData = ref.valueChanges().subscribe((docs) => {
        this.data = sortBy(docs, ['form_type.key', "create_at"]);

        this.empty = docs.length === 0;
        this.loading = false;
        callback && callback(this.data)
      })


    } else {

      const { role, key } = profile;

      this.subscribeBaseData && this.subscribeBaseData.unsubscribe()
      let ref = null

      if (role?.key === 0) {
        ref = this.ds.audiencesDBRef(ref => ref
          .where("status.key", "==", 1)
          .where('create_by', '==', key)
        )
      }

      if (role.key === -2 || role.key > 0) {
        ref = this.ds.audiencesDBRef(ref => ref
          .where("status.key", "==", 1)
          // .where('create_by', '==', key)
        )
      }

      this.subscribeBaseData = ref.valueChanges().subscribe((docs) => {
        this.data = sortBy(docs, ['form_type.key', "create_at"]);

        this.empty = docs.length === 0;
        this.loading = false;
        callback && callback(this.data)
      })
    }
  }

  @action
  async checkExistForm(member, formType) {
    const doc = await this.ds.audiencesDBRef(ref => ref
      .where('member.key', '==', member.key)
      .where('form_type.key', '==', formType.key)
      .where('status.key', '==', 1)
    ).get().toPromise()
    return pushToArray(doc)
  }

  @action
  async delete(item) {
    // this.ds.audiencesDBRef().doc(item.key).delete().then(() => {
    // })
  }

}
