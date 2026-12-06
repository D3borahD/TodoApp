import {Component, input, ChangeDetectionStrategy, output} from '@angular/core';
import {UpperCasePipe} from '@angular/common';
import {MatIcon} from '@angular/material/icon';
import {IButton} from './button.interface';

@Component({
  selector: 'app-button',
  imports: [
    UpperCasePipe,
    MatIcon
  ],
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  readonly label = input<string>('');
  readonly icon = input<string>();
  readonly disabled = input<boolean>(false);

  readonly clicked = output<void>();

  protected onClick(): void {
    this.clicked.emit();
  }
}
