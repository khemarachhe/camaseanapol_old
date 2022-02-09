import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { editorItem } from 'src/app/core/dummys/appinfo';
import { DataService } from 'src/app/core/services/data.service';
import { ConvertService } from 'src/app/services/convert.service';
import { DeleteComponent } from 'src/app/shared/components/delete/delete.component';

@Component({
  selector: 'app-article-form',
  templateUrl: './article-form.component.html',
  styleUrls: ['./article-form.component.scss']
})
export class ArticleFormComponent implements OnInit {
  form: FormGroup;
  editorItem = editorItem;

  imageAttachments = [];
  docAttachments = [];
  docCompleted = [];
  finalDocument: boolean = false;
  constructor(
    public dialog: MatDialog,
    private fb: FormBuilder,
    public ds: DataService,
  ) { }

  ngOnInit(): void {
  }
  headerForm() {
    return this.form.controls["header"] as FormArray
  }

  addNewHeaderGroup(type) {
    // const { selectedArticle } = this.store ;
    // const add = this.headerForm();
    // add.push(this.fb.group({
    //   key: [this.ds.createId()],
    //   parentKey: [selectedArticle?.key],
    //   content: [null],
    //   files: [null],
    //   imageView:[1],
    //   type: [type],
    //   created_at: [new Date()],
    //   page_key: [ConvertService.pageKey()],
    // }))
  }
  
  
  async onDeleteFile(file: any) {
    const ref = this.dialog.open(DeleteComponent, {
      data: { isDelete: true, name: file?.name, memo: `តើលោកអ្នកចង់លុបឯកសារនោះចេញពីប្រព័ន្ធមែនទេ` },
      panelClass: 'cs-dialog-doc',
      width: '500px',
      disableClose: true,
      role: 'dialog',
    });
    ref.afterClosed().subscribe(result => {
      if (result === 'yes') {
        // const { headerDocument } = this.store;
        // headerDocument.files = headerDocument.files?.filter(m => m?.key !== file?.key);
        // this.store.deleteFile(headerDocument, file, this.auth.uid, (success, error) => {
        //   if (success) {
        //     this.imageAttachments = headerDocument.files.filter(f => f.type === 'image');
        //     this.docAttachments = headerDocument.files.filter(f => f.type === 'application');
        //     this.snackBar.open(`File has been deleted successful.`, "Done", { duration: 1000 });
        //   } else {
        //     alert(error)
        //   }
        // })
      }
    })
  }
}
