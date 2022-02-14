
import { Component, OnDestroy, OnInit } from '@angular/core';
import { IPageInfo } from 'ngx-virtual-scroller';
// import { tabs } from 'src/app/core/dummys/tabs';
import { MatDialog } from '@angular/material/dialog';
import { DeleteComponent } from 'src/app/shared/components/delete/delete.component';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AuthStore } from 'src/app/core/stores/auth.store';
import { PHOTO_LIB } from 'src/app/core/dummys/appinfo';
import { IGenres } from 'src/app/core/interfaces/library.interface';

import { ActivatedRoute } from '@angular/router';
import { ARTICLE_OBJECT, CATEGORY_OBJECT } from 'src/app/core/dummys/config';
import { ChanelStore } from 'src/app/core/stores/chanel.store';
import { DataService } from 'src/app/core/services/data.service';
import { NewsVideoChannelFormComponent } from './news-video-channel-form/news-video-channel-form.component';
import { Tabs } from 'src/app/core/dummys/tabs';

@Component({
  selector: 'app-news-video-channel',
  templateUrl: './news-video-channel.component.html',
  styleUrls: ['./news-video-channel.component.scss']
})
export class NewsVideoChannelComponent implements OnInit, OnDestroy {

  tabs = Tabs.chanel;
  URL: any = PHOTO_LIB.EMPTY_PHOTO;
  selectedChanelType: any = null;
  selectedCategoryType: any = null;

  constructor(
    private dialog: MatDialog,
    private ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public store: ChanelStore,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const { id } = params;
      this.selectedChanelType = ARTICLE_OBJECT[id] || ARTICLE_OBJECT.news
      this.selectedCategoryType = CATEGORY_OBJECT[id] || CATEGORY_OBJECT.news
      this.store.fetchData(this.selectedChanelType?.key);
    })
  }

  ngOnDestroy(): void {
    this.store.unsubscribe()
  }

  create(item?: any) {
    const dialogRef = this.dialog.open(NewsVideoChannelFormComponent, {
      data: { item: item, category_type: this.selectedChanelType },
      panelClass: 'cs-dialog-wrapper',
      width: '680px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
      autoFocus: false,
    })
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  _onScroll(event: IPageInfo) {
    if (event.endIndex !== this.store.data.length - 1) return;
    this.store.fetchMore(this.selectedChanelType?.key)
  }

  delete(item: IGenres) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: { title: item.name, item: item, memo:'This record will be Delete from system.Are you sure, you want to Delete?'},
      panelClass: 'cs-dialog-wrapper',
      width: '680px',
      disableClose: false,
      role: 'dialog',
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === "yes") {
        this.store.save({ ...item, isDelete: true, deleted_at: this.ds.serverTimestamp(), deleted_by: this.auth.uid }, (success, res) => {
          if (success) {
            this.snackBar.open(`ទិន្នន័យត្រូវបានលុបចេញពីប្រព័ន្ធ.`, "ជោគជ័យ", { duration: 3000 });
          } else {
            alert(res);
          }
        })
      }
    })
  }

}
