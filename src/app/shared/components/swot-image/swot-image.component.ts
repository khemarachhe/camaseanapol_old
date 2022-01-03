import { Component, Input, OnInit } from '@angular/core';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { IFile, ImageSizeType, transformImageSameTokenNo } from 'src/app/services/fireStorage.service';

@Component({
  selector: 'app-swot-image',
  templateUrl: './swot-image.component.html',
  styleUrls: ['./swot-image.component.scss']
})
export class SwotImageComponent implements OnInit {
  @Input() file: IFile;
  @Input() size: ImageSizeType;
  @Input() classStyle: any;

  URL: string = PHOTO_LIB.EMPTY_PHOTO;
  constructor() { }

  ngOnInit(): void {
    if (this.file?.downloadURL) {
      this.URL = transformImageSameTokenNo(this.file?.downloadURL, this.size).uri
    }
  }

}
