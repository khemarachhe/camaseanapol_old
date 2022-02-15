
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { IPageInfo } from 'ngx-virtual-scroller';
import { PHOTO_LIB } from 'src/app/core/dummys/appinfo';
import { ARTICLE_OBJECT, CATEGORY_OBJECT } from 'src/app/core/dummys/config';
import { Tabs } from 'src/app/core/dummys/tabs';
import { ICategoryLevel } from 'src/app/core/interfaces/document/document.interface';
import { DeleteComponent } from 'src/app/shared/components/delete/delete.component';
import { DataService } from 'src/app/core/services/data.service';
import { AuthStore } from 'src/app/core/stores/auth.store';

import { NewsVideoCategoryFormComponent } from './news-video-category-form/news-video-category-form.component';
import { LibraryCategoryStore } from 'src/app/core/stores/libraryCategory.store';



@Component({
  selector: 'app-news-video-category',
  templateUrl: './news-video-category.component.html',
  styleUrls: ['./news-video-category.component.scss']
})
export class NewsVideoCategoryComponent implements OnInit, OnDestroy {

  tabs = Tabs.libraryCategory
  URL: string = PHOTO_LIB.EMPTY_PHOTO;
  selectedCategory: any = null;

  title: string = null;

  constructor(
    public store: LibraryCategoryStore,
    public dialog: MatDialog,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    private ds: DataService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const { id } = params;
      this.selectedCategory = ARTICLE_OBJECT[id] || ARTICLE_OBJECT.news
      this.title = this.selectedCategory?.title;
      this.tabs = Tabs.libraryCategory?.map(m => ({ ...m, path: `/apps/departments/${this.selectedCategory?.id}` }))
      this.store.fetchData(this.selectedCategory?.key)
    })
  }

  ngOnDestroy(): void {
    this.store.unsubscribe()
  }

  _onScroll(event: IPageInfo) {
    if (event.endIndex !== this.store.data.length - 1) return;
    this.store.fetchMore(this.selectedCategory?.key)
  }

  create(item?: any) {
    const dialogRef = this.dialog.open(NewsVideoCategoryFormComponent, {
      data: { item: item, category: this.selectedCategory },
      panelClass: 'cs-dialog-wrapper',
      width: '680px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  delete(item: ICategoryLevel) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: { title: item.name, item: item,memo:'This record will be Delete from system.Are you sure, you want to Delete?'},
      panelClass: 'cs-dialog-wrapper',
      width: '680px',
      disableClose: false,
      role: 'dialog',
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'yes') {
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
