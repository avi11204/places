import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mood-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mood-selector.component.html',
  styleUrls: ['./mood-selector.component.css']
})
export class MoodSelectorComponent {

  moods = ['Work', 'Date', 'Quick Bite', 'Budget', 'Chill'];

  @Output() moodSelected = new EventEmitter<string>();

  selectMood(mood: string) {
    this.moodSelected.emit(mood);
  }
}
