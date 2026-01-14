import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { MoodSelectorComponent } from './components/mood-selector/mood-selector.component';
import { InfoPanelComponent } from './components/info-panel/info-panel.component';
import { PlacesSectionComponent } from './components/places-section/places-section.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    MoodSelectorComponent,
    InfoPanelComponent,
    PlacesSectionComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  selectedMood = '';

  onMoodSelected(mood: string) {
    this.selectedMood = mood;
    console.log('Mood received:', mood);
  }
}
