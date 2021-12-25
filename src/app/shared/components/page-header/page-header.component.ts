import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'component-page-header',
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.scss']
})
export class PageHeaderComponent implements OnInit {

  @Input() class: any;
  @Input() title: string;
  @Input() process: boolean = false;
  @Output() onCreate = new EventEmitter();
  @Output() onUpdate = new EventEmitter();
  @Output() onDelete = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }

  _onCreate() {
    this.onCreate.emit();
  }
  _onUpdate() {
    this.onUpdate.emit();
  }
  _onDelete() {
    this.onDelete.emit();
  }


}
