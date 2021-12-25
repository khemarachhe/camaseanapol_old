import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'dashboard-header',
  templateUrl: './dashboard-header.component.html',
  styleUrls: ['./dashboard-header.component.scss'],
})
export class DashboardHeaderComponent implements OnInit {
  themeColor = '__core-light-mode';
  defaultSidebar = '';
  onmouse = 'focused';
  formFocus: boolean = false;
  form: FormGroup;
  @ViewChild("searchInp") SearchInp : ElementRef;
  constructor(
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      search: [null, Validators.required]
    })
  }

  ngOnInit(): void {
    // this.setDefaultTheme();
    // this.setDefaultSidebar();
  }
  ngAfterViewInit(): void {
    this.setDefaultTheme();
    this.setDefaultSidebar();
  }
  ngOnDestroy() {
  }
  alert() {
    alert('click')
  }

  clear() {
    // this.form.controls['search'].patchValue(null);
    this.form.reset();
    this.SearchInp.nativeElement.focus()
    console.log('work')
  }
  _onFocus(isFocus: boolean) {
    this.formFocus = isFocus;
  }

  
  // 
  setDefaultSidebar() {
    if (localStorage.getItem('coreSidebar')) {
      this.defaultSidebar = localStorage.getItem('coreSidebar');
      const body = document.getElementsByClassName('p-wrapper')[0];
      if (body && this.defaultSidebar) {
        body.classList.add(this.defaultSidebar);
      }
    }
  }

  togglesidebar() {
    let body = document.getElementsByClassName("p-wrapper")[0];
    if (this.defaultSidebar) {
      body.classList.remove(this.defaultSidebar);
    }
    (this.defaultSidebar == 'h-sb') ? this.defaultSidebar = '' : this.defaultSidebar = 'h-sb';
    if (this.defaultSidebar) {
      body.classList.add(this.defaultSidebar);
      localStorage.setItem('coreSidebar', this.defaultSidebar);
    } else {
      localStorage.removeItem('coreSidebar');
    }
  }
  // 

  // theme
  setDefaultTheme() {
    if (localStorage.getItem('coreTheme')) {
      this.themeColor = localStorage.getItem('coreTheme');
      const body = document.getElementsByClassName('_core-page')[0];
      if (body && this.themeColor) {
        body.classList.add(this.themeColor);
      }
    }
  }
  themeSwitcher() {
    const body = document.getElementsByClassName('_core-page')[0];
    console.log('body', body);
    
    if (body && this.themeColor) {
      body.classList.remove(this.themeColor);
    }
    (this.themeColor == '__core-light-mode') ? this.themeColor = '__core-dark-mode' : this.themeColor = '__core-light-mode';
    if (body && this.themeColor) {
      body.classList.add(this.themeColor);
      localStorage.setItem('coreTheme', this.themeColor);
    }
  }
  // 

}
