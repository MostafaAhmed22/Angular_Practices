import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
@Component({
  selector: 'app-diplay-name',
  imports: [FormsModule],
  templateUrl: './diplay-name.html',
  styleUrl: './diplay-name.css',
})
export class DiplayName {
  name: string = '';

resetName(){
  this.name = '';
}
}
