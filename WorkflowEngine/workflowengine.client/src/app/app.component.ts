import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormlyFieldConfig } from '@ngx-formly/core';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {  

  form = new FormGroup({});
  
  model: any = {attachments: [{ fileName: 'dfdf', fileType: '.png', fileSize: 'hghgfh' }]};
  fields: FormlyFieldConfig[] = [];
  constructor(private http: HttpClient) {}

  ngOnInit() {    
    this.drawForm();
    this.getDetails();
  }

  getDetails() {
    this.http.get<any>('/request').subscribe(
      (result) => {
        debugger;
        console.log(result);
        Object.assign(this.model, result);
         this.form.patchValue(result);
             // populate repeat field rows
    const repeatField = this.fields.find(f => f.key === 'attachments');
    if (repeatField && result.attachments?.length) {
      repeatField.fieldGroup = [];
      result.attachments.forEach((item:any) => {
        (this.form.get('attachments') as any).push(item); // add row to FormArray
      });
    }
         this.form.disable();
      },
      (error) => {
        console.error(error);
      }
    );
  }
  drawForm(){
    this.http.get<FormlyFieldConfig[]>('/assets/site-transfer-field.json').subscribe({
      next: (res) => {
        this.fields = res;
        this.form.disable();
      },
      error: (err) => console.error('Error loading form config', err),
    });
  }






  onSubmit() {
    console.log(this.model);
  }
}



