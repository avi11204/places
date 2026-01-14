import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-places-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './places-section.component.html',
  styleUrls: ['./places-section.component.css']
})
export class PlacesSectionComponent {

  @Input() selectedMood = '';

  places = ['Place 1', 'Place 2', 'Place 3'];
}
