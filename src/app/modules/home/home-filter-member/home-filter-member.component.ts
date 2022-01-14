import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { debounceTime, switchMap, tap } from 'rxjs/operators';
import { ReportStore } from 'src/app/core/stores/report.store';
import { MappingService } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-home-filter-member',
  templateUrl: './home-filter-member.component.html',
  styleUrls: ['./home-filter-member.component.scss']
})
export class HomeFilterMemberComponent implements OnInit {
  @Input() reportType: any;

  form: FormGroup;
  search: AbstractControl;
  data;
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
      const memberData = await this.store.fetchMembers();
      this.memberList = MappingService.autoComplete(this.search, memberData, "name");
      if (queryParams && queryParams.memberKey && memberData.length > 0) {
        const memberDoc = memberData.find(m => m.key === queryParams.memberKey)
        this.search.patchValue(memberDoc);
      }
    })
  }

  displayItem(item: any): string {
    return item ? item.name : item;
  }

  _onPress(showAll) {
    if (showAll) this.search.patchValue(null);
    
    this.router.navigate(['/'], {
      queryParams:
      {
        memberKey: showAll ? '' : this.search.value ? this.search.value.key : '',
      }
    });
  }
}
