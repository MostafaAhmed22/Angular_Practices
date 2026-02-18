import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  images: string[] = ['img1.jpg', 'img2.jpg', 'img3.jpg'];
  index: number = 0;
  path: string = 'img1.jpg';
  isSliding: boolean = false;
  intervalId: any;

  startDisplay() {
    if (this.isSliding) return;
    this.isSliding = true;
    this.intervalId = setInterval(() => {
      this.nextImage();
    }, 1000); 
  }

  stopDisplay() {
    this.isSliding = false;
    clearInterval(this.intervalId);
  }

  nextImage() {
    if (this.index === this.images.length - 1) 
      this.index = 0;
    else 
      this.index++;
    this.path = this.images[this.index];
  }

  previousImage() {
    if (this.index === 0)
      this.index = this.images.length -1;
    else 
      this.index--;

    this.path = this.images[this.index];
  }

}
