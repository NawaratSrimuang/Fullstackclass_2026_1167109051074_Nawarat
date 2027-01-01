import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calculation } from '../model/calculation';
import { HistoryList } from './history-list/history-list';

@Component({
  imports: [FormsModule, HistoryList],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  num1: string = '';
  operator: string = '';
  num2: string = '';
  histories: Calculation[] = [];

  calculate() {
    const a = Number(this.num1);
    const b = Number(this.num2);
    let result: number;

    switch (this.operator) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        result = a / b;
        break;
      default:
        return;
    }

    this.histories = [...this.histories, {
      id: this.histories.length + 1,
      num1: a,
      operator: this.operator,
      num2: b,
      result: result,
    }];
  }
}
