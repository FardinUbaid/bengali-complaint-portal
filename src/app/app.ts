import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComplaintComponent } from './complaint/complaint'; // import the complaint component

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ComplaintComponent], // import the complaint component
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bengali-complaint-portal');
}
