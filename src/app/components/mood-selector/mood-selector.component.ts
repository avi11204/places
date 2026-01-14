import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mood',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="moods">
      <div
        class="mood-card"
        *ngFor="let mood of moods"
        (click)="selectMood(mood)">
        {{ mood }}
      </div>
    </div>
  `,
  styles: [`
    .moods {
      display: flex;
      gap: 12px;
      padding: 16px;
    }
    .mood-card {
      padding: 10px 14px;
      background: #eee;
      border-radius: 8px;
      cursor: pointer;
    }
  `]
})
export class MoodComponent {
  moods = ['Work', 'Date', 'Quick Bite', 'Budget', 'Chill'];

  @Output() moodSelected = new EventEmitter<string>();

  selectMood(mood: string) {
    this.moodSelected.emit(mood);
  }
}
