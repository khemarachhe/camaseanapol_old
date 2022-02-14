import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { IPageInfo } from 'ngx-virtual-scroller';
import { AuthStore } from 'src/app/core';
import { ARTICLE_OBJECT, CATEGORY_OBJECT } from 'src/app/core/dummys/config';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { Tabs } from 'src/app/core/dummys/tabs';
import { IArticles } from 'src/app/core/interfaces/library.interface';
import { DataService } from 'src/app/core/services/data.service';
import { ArticleStore } from 'src/app/core/stores/article.store';
import { DeleteComponent } from 'src/app/shared/components/delete/delete.component';
import { NewsVideoFormComponent } from './news-video-form/news-video-form.component';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
})
export class NewsComponent implements OnInit {
  tabs = Tabs.news
  URL: any = PHOTO_LIB.EMPTY_PHOTO;

  selectedArticleType: any = null;
  selectedCategoryType: any = null;
  constructor(
    private router : Router,
    private ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    public store: ArticleStore,
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const { id } = params;
      this.selectedArticleType = ARTICLE_OBJECT[id] || ARTICLE_OBJECT.news
      this.selectedCategoryType = CATEGORY_OBJECT[id] || CATEGORY_OBJECT.news
      this.store.fetchData(this.selectedArticleType?.key);
    })
  }
  ngOnDestroy(): void {
    this.store.unsubscribe()
  }
  create(item?: any) {
    const dialogRef = this.dialog.open(NewsVideoFormComponent, {
      data: { item: item, category_type: this.selectedCategoryType, article_type: this.selectedArticleType },
      panelClass: 'cs-dialog-wrapper',
      width: '680px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
      autoFocus: false,
    })
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }
  _onArticle(item :IArticles){
    this.router.navigate([`/apps/news/article-form/${item?.key}`], { queryParams: { url: this.router.url } })
  }

  _onScroll(event: IPageInfo) {
    if (event.endIndex !== this.store.data.length - 1) return;
    this.store.fetchMore(this.selectedArticleType?.key)
  }

  delete(item: IArticles) {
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
