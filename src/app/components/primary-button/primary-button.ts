import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  imports: [],
  template: ` 
  <button 
  (click)="btn.emit()" 
  class="text-white hover:opacity-90 rounded-xl"
  [class] = "styles()" 
  [disabled]="disabled()">

    {{ label() }}
  </button> 
  `,
  styles: ``,
})
export class PrimaryButton {
  label = input("");
  secondary = input("false");
  disabled = input(false);
  small = input("false");
  
  btn = output();

  styles() {
    let style = "";
    
    if (!this.disabled() == true) {
      if (this.secondary() == 'true') style += 'bg-black';
      else style += 'bg-blue-500';
    }

    style += ' ';
    
    if (this.disabled() == true) style += 'cursor-not-allowed bg-gray-500';
    else style += 'cursor-pointer';
    
    style += ' ';

    if (this.small() == "true") style += 'px-4 py-2 text-sm';
    else style += 'px-5 py-2';



    return style;
  }

}
