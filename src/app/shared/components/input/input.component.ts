import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';

type inputType = 'text' | 'number' | 'email' | 'password';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  standalone: false,
})
export class InputComponent implements OnInit {
  @Input() type: inputType = 'text';
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() labelPlacement: string = '';
  @Input() control: FormControl = new FormControl();
  @Input() icon?: string;

  constructor() {}

  ngOnInit() {}

  public ontype(event: any) {
    this.control.setValue(event.target.value);
  }

  public onselect(event: any) {
    this.control.setValue(event.detail.value);
  }

  get isInvalid() {
    return this.control && this.control.touched && this.control.invalid;
  }
}
