import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-area-step',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './area-step.html',
  styleUrls: ['./area-step.css']
})
export class AreaStepComponent {
  @Input() form!: FormGroup; // <- must be a FormGroup
}
