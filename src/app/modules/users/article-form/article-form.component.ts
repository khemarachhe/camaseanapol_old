import { Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { editorItem, PHOTO_LIB, STATUS_OBJ } from 'src/app/core/dummys/appinfo';
import { IDocument, IHeaderInformation } from 'src/app/core/interfaces/document/document.interface';
import { DataService } from 'src/app/core/services/data.service';
import { AuthStore } from 'src/app/core/stores/auth.store';
import * as customBuild from 'src/ckeditor5/build/ckeditor';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatDialog } from '@angular/material/dialog';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { PrintService } from 'src/app/services/print.service';
import { docStatusObj } from 'src/app/core/dummys/status';
import { ActivatedRoute, Router } from '@angular/router';
import { DeleteComponent } from 'src/app/shared/components/delete/delete.component';
import { DOCUMENT_ACTION_TYPE_OBJ } from 'src/app/core/dummys/config';

import { ConvertService, removeObjArray } from 'src/app/services/convert.service';
import { ArticleStore } from 'src/app/core/stores/article.store';

@Component({
  selector: 'app-article-form',
  templateUrl: './article-form.component.html',
  styleUrls: ['./article-form.component.scss']
})
export class ArticleFormComponent implements OnInit, OnDestroy {
  @ViewChild('docAttachFile') docAttachFile: ElementRef;
  //comment
  @ViewChildren("elReference") elReference: QueryList<ElementRef>;
  @ViewChild('screen') screen: ElementRef;

  SELECTED_PHOTO: any = null;
  START_UPLOAD: boolean = false;
  URLPhoto: any = '';
  uploadPercent: any;

  NO_AVATAR = 'https://firebasestorage.googleapis.com/v0/b/sysanotta.appspot.com/o/no_image.svg?alt=media&token=f25af902-6c62-47e6-bdf3-48e3b0c6fe8c'

  SELECTED_FILES: any[] = [];
  SELECTED_DOC_FILES: any[] = [];
  START_UPLOAD_FILES: boolean = false;
  URLFile: any = '';
  uploadPercentFile: any;

  ownerKeyP: string = ''
  outputRecording: any;
  finalDocument: boolean = false;
  //comment

  DOC_STATUS = docStatusObj
  public Editor = customBuild;
  public config = {
    // placeholder: "",
    toolbar: [
      'fontfamily',
      'fontsize',
      'alignment',
      'fontColor',
      'fontBackgroundColor', '|',
      'bold',
      'italic',
      'strikethrough',
      'underline',
      'subscript',
      'superscript', '|',
      'link', '|',
      'outdent', 'indent', '|',
      'removeFormat',
      'bulletedList', 'numberedList', '|',
      // 'code', 'codeBlock', '|',
      'insertTable', '|',
      'blockQuote', '|',
      'undo', 'redo', '|',
      'heading', '|',
      'todoList',
    ],
    fontSize: {
      options: [
        'default',
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21
      ]
    },
    fontFamily: {
      options: [
        'default',
        'Ubuntu, Arial, sans-serif',
        'Ubuntu Mono, Courier New, Courier, monospace',
        'khmer os muol, khmeros_muol',
        'khmer os muol light, khmer_os_muol_light',
        'khmer os battambang, khmeros_battambang',
        'khmer os siemreap, khmeros_siemreap',
        'tacteinga'
      ]
    },
    table: {
      contentToolbar: [
        'tableColumn', 'tableRow', 'mergeTableCells',
        'tableProperties', 'tableCellProperties'
      ],
      tableProperties: {},
      tableCellProperties: {}
    }
  }
  public lessToolConfig = {
    // placeholder: "",
    toolbar: [
      'fontfamily',
      'fontsize',
      'alignment',
      'fontColor',
      'bold',
      'italic',
      'strikethrough',
      'underline',
      'bulletedList', 'numberedList', '|',
      'removeFormat',
      'undo', 'redo', '|',
      // 'heading', '|',
    ],
    fontSize: {
      options: [
        'default',
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21
      ]
    },
    fontFamily: {
      options: [
        'default',
        'Ubuntu, Arial, sans-serif',
        'Ubuntu Mono, Courier New, Courier, monospace',
        'khmer os muol, khmeros_muol',
        'khmer os muol light, khmer_os_muol_light',
        'khmer os battambang, khmeros_battambang',
        'khmer os siemreap, khmeros_siemreap',
        'tacteinga'
      ]
    },
    table: {
      contentToolbar: [
        'tableColumn', 'tableRow', 'mergeTableCells',
        'tableProperties', 'tableCellProperties'
      ],
      tableProperties: {},
      tableCellProperties: {}
    }
  }

  form: FormGroup;

  editorItem = editorItem;

  Item: IDocument = null;
  documentTitle: string;
  header = [];
  footer = [];
  process: boolean = false;
  readonly separatorKeysCodes = [ENTER, COMMA] as const;
  defaultImg = PHOTO_LIB.EMPTY;
  imageAttachments = [];
  docAttachments = [];
  docCompleted = [];

  DOCUMENT_ACTION_TYPE_OBJ = DOCUMENT_ACTION_TYPE_OBJ;

  constructor(
    private fb: FormBuilder,
    public ds: DataService,
    public store: ArticleStore,
    private route: ActivatedRoute,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public dialog: MatDialog,
    public storage: FireStorageService,
    private ps: PrintService,
    private router: Router,
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      documentTitle: [],
      header: this.fb.array([]),
    })
    this.SELECTED_DOC_FILES = [];
    this.route.params.subscribe(async params => {
      const { id } = params;
      await this.store.fetchArticle(id, res => {
        const { selectedArticle, articleContents } = this.store;
        this.Item = articleContents;
        this.documentTitle = selectedArticle?.name;
        if (articleContents && articleContents.length > 0) {
          articleContents.map(m => {
            this.addHeaderSheet(m);
          })
        }
      });
    })
  }

  ngOnDestroy() {
    this.store.documentSubscribe()
  }

  async onSelectedDocumentFile(event) {
    if (event && event.target.files.length > 0) {
      this.process = true;
      this.SELECTED_DOC_FILES = await this.storage.upload(event.target.files)
      if (this.SELECTED_DOC_FILES.length > 0) {
        this.onSave()
      }
      this.docAttachFile.nativeElement.value = "";
    }
  }


  async deleteSgImg(file, index, form) {
    const { files } = form;
    const filesData = removeObjArray(files, file?.key)
    this.headerForm().controls[index].patchValue({
      files: filesData,
    })
  }

  async onSelectedPictureFormFile(event, index, form) {
    if (event && event.target.files.length > 0) {
      this.process = true;
      const { files } = form;
      let filesData = await this.storage.upload(event.target.files);
      if (files && files.length > 0) {
        filesData = files.concat(filesData)
      }
      console.log('filesData', filesData);
      this.headerForm().controls[index].patchValue({
        files: filesData,
      })
      if (filesData && filesData?.length > 0) {
        this.onSave()
      }
      this.process = false;
      this.docAttachFile.nativeElement.value = "";
    }
  }


  contentLoaded() {
    console.log('File loaded');
  }
  async onSelectedDocumentFormFile(event, index, form) {
    if (event && event.target.files.length > 0) {
      this.process = true;
      const { files } = form;
      let filesData = await this.storage.upload(event.target.files);
      if (files && files.length > 0) {
        filesData = files.concat(filesData)
      }
      console.log('filesData', filesData);
      this.headerForm().controls[index].patchValue({
        files: filesData,
      })
      if (filesData && filesData?.length > 0) {
        this.onSave()
      }
      this.process = false;
      this.docAttachFile.nativeElement.value = "";
    }
  }

  async onSelectedAudioFormFile(event, index, form) {
    if (event && event.target.files.length > 0) {
      this.process = true;
      const { files } = form;
      let filesData = await this.storage.upload(event.target.files);
      if (files && files.length > 0) {
        filesData = files.concat(filesData)
      }
      console.log('filesData', filesData);
      this.headerForm().controls[index].patchValue({
        files: filesData,
      })
      if (filesData && filesData?.length > 0) {
        this.onSave()
      }
      this.process = false;
      this.docAttachFile.nativeElement.value = "";
    }
  }

  setImageView(value, index){
    this.headerForm().controls[index].patchValue({
      imageView: value,
    })
    this.onSave()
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

  trackByIdx(i) {
    return i;
  }

  print() {
    this.ps.print('#print', 'a4')
  }

  onPreview(item) {
    this.router.navigate(['/document/' + item?.key], {
      queryParams: {
        preview: true,
      }
    })
  }

  onPreviewFullSet(item) {
    this.router.navigate(['/document/full-set/' + item?.key], {
      queryParams: {
        preview: true,
      }
    })
  }

  compareWithFn(item1: any, item2: any) {
    return item1 && item2 ? item1.key === item2.key : item1 === item2;
  }
  headerForm() {
    return this.form.controls["header"] as FormArray
  }

  onTitleBlur(event) {
    const { documentTitle } = this.form.value;
    if (documentTitle !== this.documentTitle) {
      this.onSave();
    }
  }


  selectionChange(event, i) {
    this.onSave();
  }

  onHeaderBlur(event, i) {
    const { header } = this.form.value;
    const current = this.header && this.header.length > 0 && this.header[i]?.content;
    const { content } = header[i];
    if (content !== null && content !== current) {
      this.header[i] = header[i];
      this.onSave();
    }
  }

  //
  addHeaderSheet(item: any) {
    this.headerForm().push(this.newHeaderSheet(item));
  }
  newHeaderSheet(item: any): FormGroup {
    const { type, content, key, files,imageView, created_at, page_key } = item;
    console.log('files', files);
    
    const { selectedArticle } = this.store;

    return this.fb.group({
      key: [key || this.ds.createId()],
      parentKey: [selectedArticle?.key],
      content: [content],
      files: [files],
      imageView:[imageView??1],
      type: [type],
      created_at: [created_at?.toDate()],
      page_key: [page_key || ConvertService.pageKey()],

    })
  }

  //

  addNewHeaderGroup(type) {
    const { selectedArticle } = this.store;
    const add = this.headerForm();
    add.push(this.fb.group({
      key: [this.ds.createId()],
      parentKey: [selectedArticle?.key],
      content: [null],
      files: [null],
      imageView:[1],
      type: [type],
      created_at: [new Date()],
      page_key: [ConvertService.pageKey()],
    }))
  }

  deleteHeaderGroup(index: number, form) {
    const add = this.headerForm();
    this.store.deleteArticleContentDocument(form, (success, res) => {
      this.process = false;
      if (success) {
        // this.snackBar.open(`Document has been saved successful.`, "Done", {
        //   duration: 1000,
        //   verticalPosition: 'bottom',
        //   horizontalPosition: 'end',
        // });
      } else {
        alert(res)
      }
    })
    add.removeAt(index);
    this.onSave();
  }


  displayFn(item?: any): string | undefined {
    return item ? item.name : undefined;
  }


  onReady(editor, i, type) {
    const el = document.getElementById('editor' + i);
    editor.editing.view.focus();
    el.scrollIntoView();
  }

  async onSave() {
    const { header } = this.form.value;
    console.log('header', header);
    this.process = true;
    this.store.addArticleContentDocument(header, (success, res) => {
      this.form.enable();
      this.process = false;
      if (success) {
        this.SELECTED_DOC_FILES = [];
        this.snackBar.open(`Document has been saved successful.`, "Done", {
          duration: 1000,
          verticalPosition: 'bottom',
          horizontalPosition: 'end',
        });
      } else {
        alert(res)
      }
    })
  }

}
