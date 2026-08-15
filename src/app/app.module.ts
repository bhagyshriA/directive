import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { CreditCardDirective } from './directive/creditcard.directive';
import { HighlightDirective } from './directive/highlight.directive';
import { UppercaseDirective } from './directive/uppercase.directive';

@NgModule({
  declarations: [
    AppComponent,
    CreditCardDirective,
    HighlightDirective,
    UppercaseDirective
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }