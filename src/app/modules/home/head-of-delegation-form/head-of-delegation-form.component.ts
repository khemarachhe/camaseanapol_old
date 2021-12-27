import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { AuthService, AuthStore } from 'src/app/core';
import { formType, PHOTO_LIB, recordStatus } from 'src/app/core/dummys/status';
import { IHeadOfDelegationForm } from 'src/app/core/interfaces/user';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { FormStore } from 'src/app/core/stores/form.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-head-of-delegation-form',
  templateUrl: './head-of-delegation-form.component.html',
  styleUrls: ['./head-of-delegation-form.component.scss']
})
export class HeadOfDelegationFormComponent implements OnInit {

  form: FormGroup;
  title: AbstractControl;
  full_name: AbstractControl;
  designation: AbstractControl;
  rank: AbstractControl;
  gender: AbstractControl;
  name_on_identification_pass: AbstractControl;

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
  arrival_date_flight_no: AbstractControl;
  arrival_date_airline: AbstractControl;

  departure_date: AbstractControl;
  departure_date_flight_no: AbstractControl;
  departure_date_airline: AbstractControl;
  flight_other: AbstractControl;

  meals_provide: AbstractControl;
  meals_other: AbstractControl;

  ITEM;
  id;
  formType = formType.form1;
  SELECTED_PHOTO: any = null;
  URL: any = null;
  @ViewChild('photoFile') photoFile: ElementRef;

  constructor(
    private printService: PrintService,
    public auth: AuthStore,
    private fb: FormBuilder,
    private db: DataService,
    public store: FormStore,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    public storage: FireStorageService,
  ) { }

  ngOnInit(): void {
    this.buildForm();
    this.route.params.forEach(params => {
      this.id = params["id"];

      if (this.id !== 'draft') {

        this.store.formDoc(this.id, doc => {
          this.ITEM = doc

          if (this.ITEM) {
            const { title, full_name, designation, rank, gender, name_on_identification_pass, organization, organization_address, telephone_no, mobile_no, fax_no, email,
              passport_no, passport_place_of_issue, passport_date_of_issue, passport_date_of_expiry,
              arrival_date, arrival_date_flight_no, arrival_date_airline, departure_date, departure_date_flight_no, departure_date_airline, flight_other,
              meals_provide, meals_other,
              photo
            } = this.ITEM

            this.form.patchValue({
              title, full_name, designation, rank, gender, name_on_identification_pass, organization, organization_address, telephone_no, mobile_no, fax_no, email,
              passport_no, passport_place_of_issue, passport_date_of_issue, passport_date_of_expiry,
              arrival_date, arrival_date_flight_no, arrival_date_airline, departure_date, departure_date_flight_no, departure_date_airline, flight_other,
              meals_provide, meals_other
            })

            if(photo){
              this.URL = photo?.downloadUrl;
            }
          }
        })
      }
    })
  }

  onSelectedFile(event) {
    if (event && event.target.files.length > 0) {
      this.SELECTED_PHOTO = event.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.URL = event.target.result;
      }
      this.photoFile.nativeElement.value = "";
    }
  }

  buildForm(): void {
    this.form = this.fb.group({
      title: [null, Validators.required],
      full_name: [null, Validators.required],
      designation: [null],
      rank: [null,],
      gender: [null, Validators.required],
      name_on_identification_pass: [null],

      organization: [null, Validators.required],
      organization_address: [null, Validators.required],
      telephone_no: [null,],
      mobile_no: [null,],
      fax_no: [null],
      email: [null,],

      passport_no: [null, Validators.required],
      passport_place_of_issue: [null],
      passport_date_of_issue: [null],
      passport_date_of_expiry: [null],

      arrival_date: [null],
      arrival_date_flight_no: [null],
      arrival_date_airline: [null],

      departure_date: [null],
      departure_date_flight_no: [null],
      departure_date_airline: [null],
      flight_other: [null],

      meals_provide: [null],
      meals_other: [null],

    });
    this.title = this.form.controls["title"];
    this.full_name = this.form.controls["full_name"];
    this.designation = this.form.controls["designation"];
    this.rank = this.form.controls["rank"];
    this.gender = this.form.controls["gender"];
    this.name_on_identification_pass = this.form.controls["name_on_identification_pass"];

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

    this.meals_provide = this.form.controls["meals_provide"];
    this.meals_other = this.form.controls["meals_other"];

  }

  clickToPrint(item: any) {
    // this.printService.print(item, "a4")
  }

  async _save(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { title, full_name, designation, rank, gender, name_on_identification_pass, organization, organization_address, telephone_no, mobile_no, fax_no, email,
        passport_no, passport_place_of_issue, passport_date_of_issue, passport_date_of_expiry,
        arrival_date, arrival_date_flight_no, arrival_date_airline, departure_date, departure_date_flight_no, departure_date_airline, flight_other,
        meals_provide, meals_other
      } = f

      const { uid } = this.auth


    
      const item: IHeadOfDelegationForm = {
        key: this.ITEM ? this.ITEM.key : this.db.createId(),

        create_date: this.ITEM ? this.ITEM.create_date : new Date(),
        create_date_key: this.ITEM ? this.ITEM.create_date_key : ConvertService.dateKey(),
        create_by: uid,
        update_date: new Date(),
        update_date_key: ConvertService.dateKey(),
        update_by: uid,
        page_key: ConvertService.pageKey(),
        status: recordStatus.active,
        form_type: this.formType,

        title,
        full_name,
        designation,
        rank,
        gender,
        name_on_identification_pass,

        organization,
        organization_address,
        telephone_no,
        mobile_no,
        fax_no,
        email,

        passport_no,
        passport_place_of_issue,
        passport_date_of_issue,
        passport_date_of_expiry,

        arrival_date,
        arrival_date_flight_no,
        arrival_date_airline,

        departure_date,
        departure_date_flight_no,
        departure_date_airline,
        flight_other,

        meals_provide,
        meals_other,

        photo:this.ITEM?this.ITEM.photo:null,

      };

      if (this.SELECTED_PHOTO) {
        if (item?.photo) {
          await this.storage.deleteFile(item?.photo);
        }
        const file = await this.storage.upload([this.SELECTED_PHOTO])
        item.photo = file[0]
      }

      this.store.addForm1(item, (success, error) => {
        if (success) {
          this.snackBar.open("Recode have been added successful.", "done", {
            duration: 2000
          });
        } else {
          this.snackBar.open(error, "Error");
        }
      }
      );
    }
  }

}
