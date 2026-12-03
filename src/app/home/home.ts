import { Component } from '@angular/core';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-home',
  imports: [DragDropModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  ngOnInit() {
  }

  range(start: number, end: number): number[] {
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

}
