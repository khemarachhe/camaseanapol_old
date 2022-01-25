import { SelectionModel } from '@angular/cdk/collections';
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatListOption, MatSelectionList } from '@angular/material/list';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, switchMap, tap } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { SHIRT_SIZE, YesNo } from 'src/app/core/dummys/status';
import { AutoCompleteStore } from 'src/app/core/stores/autocomplete.store';
import { FormStore } from 'src/app/core/stores/form.store';
import { MappingService } from 'src/app/services/mapping.service';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-print-clothes',
  templateUrl: './print-clothes.component.html',
  styleUrls: ['./print-clothes.component.scss']
})
export class PrintClothesComponent implements OnInit {
  @ViewChild('playGolf', { static: true }) playGolf: MatSelectionList;
  @ViewChild('shirtSize', { static: true }) shirtSize: MatSelectionList;
  form: FormGroup;
  yesNoSelected;
  shirtSizeSelected;
  yesNoList = YesNo
  shirtSizeList = SHIRT_SIZE
  mailText;

  URL: any = null;
  CP_URL: any = null;
  filteredStatesCountry: any;
  passport_place_of_issue: AbstractControl;
  golf_play: AbstractControl;
  golf_shirt_size: AbstractControl;
  golf_handicap: AbstractControl;
  ITEM;
  id;
  constructor(
    private ps :PrintService,
    private fb: FormBuilder,
    public auth: AuthStore,
    private route: ActivatedRoute,
    private router: Router,
    public store: FormStore,
    private autoStore: AutoCompleteStore,
    private dialogRef: MatDialogRef<PrintClothesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
    this.buildForm();
    const { item} = this.data;
    this.mailText = `mailto:${this.auth?.contact?.email}`;
    
    
    if(item){
      this.id =item?.key;


        this.store.formDoc(this.id, doc => {
          
          
          this.ITEM = doc
          


          if (this.ITEM) {
            const { title, full_name, designation, rank, gender, name_on_identification_pass, organization, organization_address, telephone_no, mobile_no, fax_no, email,
              passport_no, passport_place_of_issue,

              size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
              golf_play, golf_shirt_size, golf_handicap,
              
            } = this.ITEM

            this.yesNoSelected = golf_play;
            this.shirtSizeSelected = golf_shirt_size;
            

            this.form.patchValue({
              title, full_name, designation, rank, gender, name_on_identification_pass, organization, organization_address, telephone_no, mobile_no, fax_no, email,
              passport_no, passport_place_of_issue,
              

              size_a, size_b, size_c, size_d, size_e, size_f, size_g, size_h, size_i, size_j,
              golf_handicap,
              
            })
          }
        })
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

    }
     
  }
  print() {
    this.ps.print('#printD', 'a4');
  }
  compareObjects(o1: any, o2: any): boolean {
    if (o2) return o1.key === o2.key;
  }
  closed(){
    this.dialogRef.close();
  }
  buildForm(): void {
    this.form = this.fb.group({
      
      passport_place_of_issue: [null, [Validators.required, MappingService.validSelected.bind(this)]],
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
    

    
    this.passport_place_of_issue = this.form.controls["passport_place_of_issue"];
    

   

    this.golf_play = this.form.controls["golf_play"];
    this.golf_shirt_size = this.form.controls["golf_shirt_size"];
    this.golf_handicap = this.form.controls["golf_handicap"];

    // this.playGolf.selectedOptions = new SelectionModel<MatListOption>(false);
    // this.shirtSize.selectedOptions = new SelectionModel<MatListOption>(false);
    // this.covidV.selectedOptions = new SelectionModel<MatListOption>(false);

  }
}
