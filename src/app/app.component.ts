import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { MoodComponent } from './components/mood-selector/mood-selector.component';
import { InfoComponent } from './components/info-planel/info-panel.component';
import { MapComponent } from './components/map/map.component';
import { PlacesComponent } from './components/places/places.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    MoodComponent,
    InfoComponent,
    MapComponent,
    PlacesComponent
  ],
  template: `
    <app-header></app-header>
    <app-mood (moodSelected)="selectedMood = $event"></app-mood>
    <app-info></app-info>
    <app-map></app-map>
    <app-places [selectedMood]="selectedMood"></app-places>
  `
})
export class AppComponent {
  selectedMood = '';
}
