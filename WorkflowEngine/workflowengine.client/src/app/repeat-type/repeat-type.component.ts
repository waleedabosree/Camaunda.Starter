import { Component } from '@angular/core';
import { FieldArrayType, FormlyFieldConfig } from '@ngx-formly/core';

@Component({
  selector: 'formly-repeat-section',
  templateUrl: './repeat-type.component.html',
  styleUrls: ['./repeat-type.component.css']
})
export class RepeatTypeComponent extends FieldArrayType {


    get columns() {
    return (this.field.fieldArray as FormlyFieldConfig).fieldGroup || [];
  }

  // add() {
  //   this.field.fieldArray.push({});
  // }
  // override remove(index: number) {
  //   alert(index);
  // }
}
