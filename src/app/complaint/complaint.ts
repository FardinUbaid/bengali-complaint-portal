import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AreaStepComponent } from './steps/area-step/area-step';

@Component({
  selector: 'app-complaint',
  standalone: true,
  imports: [ReactiveFormsModule, AreaStepComponent, CommonModule],
  templateUrl: './complaint.html',
  styleUrls: ['./complaint.css']
})
export class ComplaintComponent {
  form: FormGroup;
  currentStep = 0;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      area: this.fb.group({
        anonymous: [false],
        latitude: [''],
        longitude: [''],
        union: [''],
        ward: [''],
        village: [''],
        address: [''],
        occurrenceDate: [''],
        occurrenceTime: ['']
      }),
      type: [''],
      accused: this.fb.group({}),
      proof: [''],
      description: this.fb.group({
        subject: [''],
        details: ['']
      })
    });
  }

  // Type-safe getter for Area Step
  get areaForm(): FormGroup {
    return this.form.get('area') as FormGroup;
  }

  nextStep() {
    if (this.currentStep < 5) this.currentStep++;
  }

  prevStep() {
    if (this.currentStep > 0) this.currentStep--;
  }
}
