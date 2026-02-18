import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-temp-converter',
  imports: [FormsModule],
  templateUrl: './temp-converter.html',
  styleUrl: './temp-converter.css',
})
export class TempConverter {
  celiTemp: number | null = null;
  fahTemp: number | null = null;

  onCelsiusChange() {
    if (this.celiTemp !== null) {
      this.fahTemp = ((this.celiTemp * 9) / 5 + 32) ;
    } else {
      this.fahTemp = null;
    }
  }

  onFahrenheitChange() {
    if (this.fahTemp !== null) {
      this.celiTemp = (((this.fahTemp - 32) * 5) / 9);
    } else {
      this.celiTemp = null;
    }
  }
}
