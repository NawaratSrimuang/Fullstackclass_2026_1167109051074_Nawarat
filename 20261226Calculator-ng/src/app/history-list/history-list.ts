import { Component, Input } from '@angular/core';
import { Calculation } from '../../model/calculation';

@Component({
  imports: [],
  selector: 'app-history-list',
  styleUrl: './history-list.scss',
  templateUrl: './history-list.html',
})
export class HistoryList {
  @Input() histories: Calculation[] = [];
}
