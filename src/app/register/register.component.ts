import { Component,OnInit } from '@angular/core';

import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  public safeURL: SafeResourceUrl= '';  // Added type for safeURL

  constructor(private _sanitizer: DomSanitizer) { }

  ngOnInit(): void {  // Implement the OnInit interface
    this.safeURL = this._sanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/RdwhSc-hYew ');
  }
}

