import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { FormlyModule } from '@ngx-formly/core';
import { FormlyMaterialModule } from '@ngx-formly/material';
import { RepeatTypeComponent } from './repeat-type/repeat-type.component';

@NgModule({
  declarations: [
    AppComponent,
    RepeatTypeComponent
  ],
  imports: [
    BrowserModule,
     HttpClientModule,
     ReactiveFormsModule,
     FormlyMaterialModule,
    FormlyModule.forRoot({
      types: [{name: 'repeat',component: RepeatTypeComponent}],
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
