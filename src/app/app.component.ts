import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  moods = ['Work', 'Date', 'Quick Bite', 'Budget', 'Chill'];

  selectedMood = '';
  weather = '🌤 28°C';
  currentTime = new Date().toLocaleTimeString();

  places = ['Place 1', 'Place 2', 'Place 3'];

  toggleTheme() {
    document.body.classList.toggle('dark');
  }

  selectMood(mood: string) {
    this.selectedMood = mood;
    console.log('Selected mood:', mood);
  }
}
