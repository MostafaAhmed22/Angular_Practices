import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DiplayName } from './components/diplay-name/diplay-name';
import { Gallery } from './components/gallery/gallery';
import { TempConverter } from './components/temp-converter/temp-converter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,DiplayName,Gallery,TempConverter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Day1');
 
}
