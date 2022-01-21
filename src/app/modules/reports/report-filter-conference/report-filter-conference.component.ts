import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { POSITIONS } from 'src/app/core/dummys/report';
import { ReportStore } from 'src/app/core/stores/report.store';
import { MappingService } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-report-filter-conference',
  templateUrl: './report-filter-conference.component.html',
  styleUrls: ['./report-filter-conference.component.scss']
})
export class ReportFilterConferenceComponent implements OnInit {
  @Input() reportType: any;

  form: FormGroup;
  search: AbstractControl;
  data;

  positions = POSITIONS;
  pos_value = null;

  constructor(
    public store: ReportStore,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  memberList: any
  ngOnInit(): void {
    this.form = this.fb.group({
      search: [null, [Validators.required, MappingService.validSelected.bind(this)]],
    });
    this.search = this.form.controls["search"];
    this.route.queryParams.subscribe(async queryParams => {
      const memberData = await this.store.fetchPositions();
      this.memberList = MappingService.autoComplete(this.search, memberData, "position");
      if (queryParams && queryParams.memberKey && memberData.length > 0) {
        const memberDoc = memberData.find(m => m.key === queryParams.memberKey)
        this.search.patchValue(memberDoc);
      }

    })
  }

  displayItem(item: any): string {
    return item ? item.text : item;
  }

  _onPress(showAll) {

    if (showAll) {

      this.search.patchValue(null);
      this.router.navigate(['/reports/' + this.reportType]);
    } else {
      
      const { search } = this.form.value;
      this.router.navigate(['/reports/' + this.reportType], {
        queryParams:
        {
          'posKey': search?.key + 1,
        }
      });
    }

  }

}
