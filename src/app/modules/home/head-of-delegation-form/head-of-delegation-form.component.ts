import { SelectionModel } from '@angular/cdk/collections';
import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatListOption, MatSelectionList } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, tap, switchMap } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { CONFIG, COVID19, formType, Genders, PHOTO_LIB, recordStatus, SHIRT_SIZE, YesNo } from 'src/app/core/dummys/status';
import { IHeadOfDelegationForm } from 'src/app/core/interfaces/user';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { AutoCompleteStore } from 'src/app/core/stores/autocomplete.store';
import { BaseStore } from 'src/app/core/stores/base.store';
import { FormStore } from 'src/app/core/stores/form.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { MappingService } from 'src/app/services/mapping.service';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-head-of-delegation-form',
  templateUrl: './head-of-delegation-form.component.html',
  styleUrls: ['./head-of-delegation-form.component.scss']
})
export class HeadOfDelegationFormComponent implements OnInit {
  @ViewChild('playGolf', { static: true }) playGolf: MatSelectionList;
  @ViewChild('shirtSize', { static: true }) shirtSize: MatSelectionList;
  @ViewChild('covidV', { static: true }) covidV: MatSelectionList;

  form: FormGroup;
  title: AbstractControl;
  full_name: AbstractControl;
  designation: AbstractControl;
  rank: AbstractControl;
  gender: AbstractControl;
  name_on_identification_pass: AbstractControl;
  covid: AbstractControl;

  organization: AbstractControl;
  organization_address: AbstractControl;
  telephone_no: AbstractControl;
  mobile_no: AbstractControl;
  fax_no: AbstractControl;
  email: AbstractControl;

  passport_no: AbstractControl;
  passport_place_of_issue: AbstractControl;
  passport_date_of_issue: AbstractControl;
  passport_date_of_expiry: AbstractControl;

  arrival_date: AbstractControl;
  arrival_date_hh: AbstractControl;
  arrival_date_mm: AbstractControl;
  arrival_date_flight_no: AbstractControl;
  arrival_date_airline: AbstractControl;

  departure_date: AbstractControl;
  departure_date_hh: AbstractControl;
  departure_date_mm: AbstractControl;
  departure_date_flight_no: AbstractControl;
  departure_date_airline: AbstractControl;
  flight_other: AbstractControl;

  meal_vegetarian: AbstractControl;
  meal_other: AbstractControl;
  meal_other_description: AbstractControl;

  golf_play: AbstractControl;
  golf_shirt_size: AbstractControl;
  golf_handicap: AbstractControl;

  ITEM;
  id;
  formType = formType.form1;
  SELECTED_PHOTO: any = null;
  SELECTED_PHOTO_CP: any = null;
  URL: any = null;
  CP_URL: any = null;

  genderList = Genders
  yesNoList = YesNo
  shirtSizeList = SHIRT_SIZE

  covidList = COVID19
  covidSelected;

  @ViewChild('photoFile') photoFile: ElementRef;
  @ViewChild('photoFileCP') photoFileCP: ElementRef;
  filteredStatesCountry: any;

  yesNoSelected;
  shirtSizeSelected;
  mailText;

  process = false

  hideGolfShirt = false
  constructor(
    private ps: PrintService,
    public auth: AuthStore,
    private fb: FormBuilder,
    private ds: DataService,
    public store: FormStore,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private router: Router,
    public storage: FireStorageService,
    private baseStore: BaseStore,
    private autoStore: AutoCompleteStore,

  ) { }

  ngOnInit(): void {
    this.buildForm();

    this.mailText = `mailto:${this.auth?.contact?.email}`
    this.route.params.forEach(async params => {
      this.id = params["id"];

      const { profile } = this.auth
      let memberData = null

      if (this.id !== 'draft') {

        this.store.formDoc(this.id, doc => {
          this.ITEM = doc

          if (this.ITEM) {
            const { title, full_name, designation, rank, gender, name_on_identification_pass, covid, organization, organization_address, telephone_no, mobile_no, fax_no, email,
              passport_no, passport_place_of_issue, passport_date_of_issue, passport_date_of_expiry,
              arrival_date, arrival_date_hh, arrival_date_mm, arrival_date_flight_no, arrival_date_airline, departure_date, departure_date_hh, departure_date_mm, departure_date_flight_no, departure_date_airline, flight_other,
              meal_vegetarian, meal_other, meal_other_description,

              size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
              golf_play, golf_shirt_size, golf_handicap,
              photo, photo_cp,
              member
            } = this.ITEM

            memberData = member
            if (memberData?.type?.key === 2 || memberData?.type?.key === 3) {
              this.hideGolfShirt = true
            }

            this.yesNoSelected = golf_play;
            this.shirtSizeSelected = golf_shirt_size;
            this.covidSelected = covid;

            this.form.patchValue({
              title, full_name, designation, rank, gender, name_on_identification_pass, organization, organization_address, telephone_no, mobile_no, fax_no, email,
              passport_no, passport_place_of_issue,
              passport_date_of_issue: passport_date_of_issue ? passport_date_of_issue.toDate() : null,
              passport_date_of_expiry: passport_date_of_expiry ? passport_date_of_expiry.toDate() : null,
              arrival_date: arrival_date ? arrival_date.toDate() : null,
              arrival_date_hh, arrival_date_mm,
              arrival_date_flight_no, arrival_date_airline,
              departure_date: departure_date ? departure_date.toDate() : null,
              departure_date_hh, departure_date_mm,
              departure_date_flight_no, departure_date_airline, flight_other,
              meal_vegetarian, meal_other, meal_other_description,

              size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
              golf_handicap,
            })

            if (photo) {
              this.URL = photo?.downloadUrl;
            }

            if (photo_cp) {
              this.CP_URL = photo_cp?.downloadUrl;
            }

            if (meal_vegetarian === true) {
              this.meal_other.patchValue(false);
              this.meal_other_description.disable()
            }

            if (meal_other === true) {
              this.meal_vegetarian.patchValue(false);
              this.meal_other_description.enable()
            }

          }
        })
      } else {

        memberData = profile.member
        if (memberData.type.key === 2 || memberData.type.key === 3) {
          this.hideGolfShirt = true
        }
        this.meal_other_description.disable()
      }


      this.autoStore.fetchAutoCountry(docs => {
        if (docs) {
          this.filteredStatesCountry = docs;
        }
      });

      this.passport_place_of_issue.valueChanges
        .pipe(
          debounceTime(300),
          tap(() => (false)),
          switchMap(value => this.autoStore.fetchAutoSearchCountry("country_keyword", value, docs => {
            if (docs) {
              this.filteredStatesCountry = docs //.filter(m => m.key !== CAMBODIA_KEY);
            }
          }))
        ).subscribe(res => { });

    })
  }

  onChangeMeaVegetarian(event) {
    if (event.checked === true) {
      this.meal_other.patchValue(false);
      this.meal_other_description.disable()
    } else {
      this.meal_other.patchValue(true);
      this.meal_other_description.disable()
    }
  }

  onChangeMealOther(event) {
    if (event.checked === true) {
      this.meal_vegetarian.patchValue(false);
      this.meal_other_description.enable()
    } else {
      this.meal_vegetarian.patchValue(true);
      this.meal_other_description.disable()
    }
  }

  displayItemCountry(item: any): string {
    return item ? item.en_short_name : item;
  }

  compareObjects(o1: any, o2: any): boolean {
    if (o2) return o1.key === o2.key;
  }

  onSelectedFile(event) {
    if (event && event.target.files.length > 0) {
      this.SELECTED_PHOTO = event.target.files[0];
      if (this.SELECTED_PHOTO && this.SELECTED_PHOTO.size && ((this.SELECTED_PHOTO.size / 1024) > CONFIG.IMG_SIZE)) {
        alert('Image size is too large. Please select image less than ' + (CONFIG.IMG_SIZE / 1000) + 'MB');
        this.SELECTED_PHOTO = null
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.URL = event.target.result;
      }
      this.photoFile.nativeElement.value = "";
    }
  }

  onSelectedFileCP(event) {
    if (event && event.target.files.length > 0) {
      this.SELECTED_PHOTO_CP = event.target.files[0];
      if (this.SELECTED_PHOTO_CP && this.SELECTED_PHOTO_CP.size && ((this.SELECTED_PHOTO_CP.size / 1024) > CONFIG.IMG_SIZE)) {
        alert('Image size is too large. Please select image less than ' + (CONFIG.IMG_SIZE / 1000) + 'MB');
        this.SELECTED_PHOTO_CP = null
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.CP_URL = event.target.result;
      }
      this.photoFileCP.nativeElement.value = "";
    }
  }

  buildForm(): void {
    this.form = this.fb.group({
      title: [null, Validators.required],
      full_name: [null, Validators.required],
      designation: [null],
      rank: [null, Validators.required],
      gender: [null, Validators.required],
      name_on_identification_pass: [null],
      covid: [null],

      organization: [null, Validators.required],
      organization_address: [null, Validators.required],
      telephone_no: [null, Validators.required],
      mobile_no: [null, Validators.required],
      fax_no: [null],
      email: [null, [Validators.required, Validators.email, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]],

      passport_no: [null, Validators.required],
      // passport_place_of_issue: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      passport_place_of_issue: [null, ],

      passport_date_of_issue: [null, Validators.required],
      passport_date_of_expiry: [null, Validators.required],

      arrival_date: [null],
      arrival_date_hh: [null],
      arrival_date_mm: [null],
      arrival_date_flight_no: [null],
      arrival_date_airline: [null],

      departure_date: [null],
      departure_date_hh: [null],
      departure_date_mm: [null],
      departure_date_flight_no: [null],
      departure_date_airline: [null],
      flight_other: [null],

      meal_vegetarian: [null],
      meal_other: [null],
      meal_other_description: [null],

      size_a: [null],
      size_b: [null],
      size_c: [null],
      size_d: [null],
      size_e: [null],
      size_f: [null],
      size_g: [null],
      size_h: [null],
      size_i: [null],
      size_j: [null],

      golf_play: [null],
      golf_shirt_size: [null],
      golf_handicap: [null],

    });
    this.title = this.form.controls["title"];
    this.full_name = this.form.controls["full_name"];
    this.designation = this.form.controls["designation"];
    this.rank = this.form.controls["rank"];
    this.gender = this.form.controls["gender"];
    this.name_on_identification_pass = this.form.controls["name_on_identification_pass"];
    this.covid = this.form.controls["covid"];

    this.organization = this.form.controls["organization"];
    this.organization_address = this.form.controls["organization_address"];
    this.telephone_no = this.form.controls["telephone_no"];
    this.mobile_no = this.form.controls["mobile_no"];
    this.fax_no = this.form.controls["fax_no"];
    this.email = this.form.controls["email"];

    this.passport_no = this.form.controls["passport_no"];
    this.passport_place_of_issue = this.form.controls["passport_place_of_issue"];
    this.passport_date_of_issue = this.form.controls["passport_date_of_issue"];
    this.passport_date_of_expiry = this.form.controls["passport_date_of_expiry"];

    this.arrival_date = this.form.controls["arrival_date"];
    this.arrival_date_flight_no = this.form.controls["arrival_date_flight_no"];
    this.arrival_date_airline = this.form.controls["arrival_date_airline"];

    this.departure_date = this.form.controls["departure_date"];
    this.departure_date_flight_no = this.form.controls["departure_date_flight_no"];
    this.departure_date_airline = this.form.controls["departure_date_airline"];
    this.flight_other = this.form.controls["flight_other"];

    this.meal_vegetarian = this.form.controls["meal_vegetarian"];
    this.meal_other = this.form.controls["meal_other"];
    this.meal_other_description = this.form.controls["meal_other_description"];

    this.golf_play = this.form.controls["golf_play"];
    this.golf_shirt_size = this.form.controls["golf_shirt_size"];
    this.golf_handicap = this.form.controls["golf_handicap"];

    if (this.playGolf)
      this.playGolf.selectedOptions = new SelectionModel<MatListOption>(false);
    if (this.shirtSize)
      this.shirtSize.selectedOptions = new SelectionModel<MatListOption>(false);
    this.covidV.selectedOptions = new SelectionModel<MatListOption>(false);

  }

  clickToPrint(item: any) {
    // this.printService.print(item, "a4")
  }

  async onRemovePhoto() {
    this.URL = null;
    this.SELECTED_PHOTO = null;
    this.photoFile.nativeElement.value = "";

    if (!this.ITEM) return;
    const { photo } = this.ITEM
    await this.storage.deleteFile(photo);

    this.store.removePhoto(this.ITEM, (success, error) => {
      if (success) {
        this.form.enable();
        this.snackBar.open("Remove picture profile successfully.", "done", {
          duration: 2000
        });
      } else {
        this.snackBar.open(error, "Error");
      }
    });
  }

  async onRemovePhotoCP() {
    this.CP_URL = null;
    this.SELECTED_PHOTO_CP = null;
    this.photoFileCP.nativeElement.value = "";

    if (!this.ITEM) return;
    const { photo_cp } = this.ITEM
    await this.storage.deleteFile(photo_cp);

    this.store.removePhotoCP(this.ITEM, (success, error) => {
      if (success) {
        this.form.enable();
        this.snackBar.open("Remove copy passport photo successfully.", "done", {
          duration: 2000
        });
      } else {
        this.snackBar.open(error, "Error");
      }
    });
  }

  async _save(f: any) {
    if (!this.URL || !this.CP_URL) {
      alert("Please attached a photo")
      return
    }
    if (this.form.valid) {
      this.process = true
      this.form.disable();
      const { title, full_name, designation, rank, gender, name_on_identification_pass, covid, organization, organization_address, telephone_no, mobile_no, fax_no, email,
        passport_no, passport_place_of_issue, passport_date_of_issue, passport_date_of_expiry,
        arrival_date, arrival_date_hh, arrival_date_mm, arrival_date_flight_no, arrival_date_airline, departure_date, departure_date_hh, departure_date_mm, departure_date_flight_no, departure_date_airline, flight_other,
        meal_vegetarian, meal_other, meal_other_description,

        size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
        golf_play, golf_shirt_size, golf_handicap,
      } = f

      const { uid, profile } = this.auth

      const item: IHeadOfDelegationForm = {
        key: this.ITEM ? this.ITEM.key : this.ds.createId(),

        create_date: this.ITEM ? this.ITEM.create_date : new Date(),
        create_date_key: this.ITEM ? this.ITEM.create_date_key : ConvertService.dateKey(),
        create_by: this.ITEM ? this.ITEM.create_by : uid,
        page_key: this.ITEM ? this.ITEM.page_key : ConvertService.pageKey(),
        status: this.ITEM ? this.ITEM.status : recordStatus.active,

        update_date: new Date(),
        update_date_key: ConvertService.dateKey(),
        update_by: uid,
        form_type: this.formType,
        member: this.ITEM && this.ITEM.member ? this.ITEM.member : profile.member,

        title,
        full_name,
        designation: null,
        rank,
        gender: gender ? gender : null,
        name_on_identification_pass,
        covid: covid && covid.length > 0 ? covid[0] : null,

        organization,
        organization_address,
        telephone_no,
        mobile_no,
        fax_no,
        email,

        passport_no,
        passport_place_of_issue: passport_place_of_issue ? passport_place_of_issue : null,
        passport_date_of_issue: passport_date_of_issue ? passport_date_of_issue : null,
        passport_date_of_issue_key: passport_date_of_issue ? ConvertService.toDateKey(passport_date_of_issue) : null,
        passport_date_of_expiry: passport_date_of_expiry ? passport_date_of_expiry : null,
        passport_date_of_expiry_key: passport_date_of_expiry ? ConvertService.toDateKey(passport_date_of_expiry) : null,

        arrival_date: arrival_date ? arrival_date : null,
        arrival_date_key: arrival_date ? ConvertService.toDateKey(arrival_date) : null,
        arrival_date_hh,
        arrival_date_mm,
        arrival_date_flight_no,
        arrival_date_airline,

        departure_date: departure_date ? departure_date : null,
        departure_date_key: departure_date ? ConvertService.toDateKey(departure_date) : null,

        departure_date_hh,
        departure_date_mm,
        departure_date_flight_no,
        departure_date_airline,
        flight_other,

        meal_vegetarian,
        meal_other,
        meal_other_description: meal_other_description ? meal_other_description : null,

        photo: this.ITEM ? this.ITEM.photo : null,
        photo_cp: this.ITEM ? this.ITEM.photo_cp : null,

        size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
        golf_play: golf_play && golf_play.length > 0 ? golf_play[0] : null,
        golf_shirt_size: golf_shirt_size && golf_shirt_size.length > 0 ? golf_shirt_size[0] : null,
        golf_handicap,

        isSubmitted: true,

      };

      if (this.SELECTED_PHOTO) {
        if (item?.photo) {
          await this.storage.deleteFile(item?.photo);
        }
        const file = await this.storage.upload([this.SELECTED_PHOTO])
        item.photo = file[0]
      }

      if (this.SELECTED_PHOTO_CP) {
        if (item?.photo_cp) {
          await this.storage.deleteFile(item?.photo_cp);
        }
        const file = await this.storage.upload([this.SELECTED_PHOTO_CP])
        item.photo_cp = file[0]
      }

      this.store.addForm1(item, (success, error) => {
        if (success) {
          this.form.enable();
          this.process = false
          this.router.navigate([`/head-of-delegation/${item.key}`]);
          this.snackBar.open("Register Form have been submitted successful.", "done", {
            duration: 2000
          });
        } else {
          this.form.enable();
          this.process = false
          this.snackBar.open(error, "Error");
        }
      });
    }
  }

  async _saveDraft(f: any) {

    this.form.disable();
    this.process = true
    const { title, full_name, designation, rank, gender, name_on_identification_pass, covid, organization, organization_address, telephone_no, mobile_no, fax_no, email,
      passport_no, passport_place_of_issue, passport_date_of_issue, passport_date_of_expiry,
      arrival_date, arrival_date_hh, arrival_date_mm, arrival_date_flight_no, arrival_date_airline, departure_date, departure_date_hh, departure_date_mm, departure_date_flight_no, departure_date_airline, flight_other,
      meal_vegetarian, meal_other, meal_other_description,

      size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
      golf_play, golf_shirt_size, golf_handicap,
    } = f

    const { uid, profile } = this.auth

    const item: IHeadOfDelegationForm = {
      key: this.ITEM ? this.ITEM.key : this.ds.createId(),

      create_date: this.ITEM ? this.ITEM.create_date : new Date(),
      create_date_key: this.ITEM ? this.ITEM.create_date_key : ConvertService.dateKey(),
      create_by: this.ITEM ? this.ITEM.create_by : uid,
      page_key: this.ITEM ? this.ITEM.page_key : ConvertService.pageKey(),
      status: this.ITEM ? this.ITEM.status : recordStatus.active,

      update_date: new Date(),
      update_date_key: ConvertService.dateKey(),
      update_by: uid,
      form_type: this.formType,
      // member: this.ITEM && this.ITEM.member ? this.ITEM.member : profile.member || null,
      member: null,

      title,
      full_name,
      designation: null,
      rank,
      gender: gender ? gender : null,
      name_on_identification_pass,
      covid: covid && covid.length > 0 ? covid[0] : null,

      organization,
      organization_address,
      telephone_no,
      mobile_no,
      fax_no,
      email,

      passport_no,
      passport_place_of_issue: passport_place_of_issue ? passport_place_of_issue : null,
      passport_date_of_issue: passport_date_of_issue ? passport_date_of_issue : null,
      passport_date_of_issue_key: passport_date_of_issue ? ConvertService.toDateKey(passport_date_of_issue) : null,
      passport_date_of_expiry: passport_date_of_expiry ? passport_date_of_expiry : null,
      passport_date_of_expiry_key: passport_date_of_expiry ? ConvertService.toDateKey(passport_date_of_expiry) : null,

      arrival_date: arrival_date ? arrival_date : null,
      arrival_date_key: arrival_date ? ConvertService.toDateKey(arrival_date) : null,
      arrival_date_hh,
      arrival_date_mm,
      arrival_date_flight_no,
      arrival_date_airline,

      departure_date: departure_date ? departure_date : null,
      departure_date_key: departure_date ? ConvertService.toDateKey(departure_date) : null,

      departure_date_hh,
      departure_date_mm,
      departure_date_flight_no,
      departure_date_airline,
      flight_other,

      meal_vegetarian,
      meal_other,
      meal_other_description: meal_other_description ? meal_other_description : null,

      photo: this.ITEM ? this.ITEM.photo : null,
      photo_cp: this.ITEM ? this.ITEM.photo_cp : null,

      size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
      golf_play: golf_play && golf_play.length > 0 ? golf_play[0] : null,
      golf_shirt_size: golf_shirt_size && golf_shirt_size.length > 0 ? golf_shirt_size[0] : null,
      golf_handicap,

      isSubmitted: false,
    };

    // if (this.SELECTED_PHOTO) {
    //   if (item?.photo) {
    //     await this.storage.deleteFile(item?.photo);
    //   }
    //   const file = await this.storage.upload([this.SELECTED_PHOTO])
    //   item.photo = file[0]
    // }

    // if (this.SELECTED_PHOTO_CP) {
    //   if (item?.photo_cp) {
    //     await this.storage.deleteFile(item?.photo_cp);
    //   }
    //   const file = await this.storage.upload([this.SELECTED_PHOTO_CP])
    //   item.photo_cp = file[0]
    // }

    this.store.addForm1(item, (success, error) => {
      if (success) {
        this.form.enable();
        this.process = false
        this.router.navigate([`/head-of-delegation/${item.key}`]);
        this.snackBar.open("Register Form have been submitted successful.", "done", {
          duration: 2000
        });
      } else {
        this.form.enable();
        this.process = false
        this.snackBar.open(error, "Error");
      }
    });

  }

  _addSpouse() {
    const { key, ref } = this.ITEM
    this.router.navigate([`/head-of-delegation/${key}/spouse/${ref || 'draft'}/add`]);
  }

  _addNew() {
    this.router.navigate([`/head-of-delegation/draft`]);
  }

  print() {
    this.ps.print('#printA', 'a4');
  }

  inputChanged(event, index) {
    const value = event.target.value
    let dom = document.querySelector('#print' + index)
    dom.innerHTML = value
  }
}
