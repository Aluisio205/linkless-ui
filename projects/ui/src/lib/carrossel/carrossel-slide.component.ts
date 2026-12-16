import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Um slide do `lk-carrossel`. */
@Component({
  selector: 'lk-carrossel-slide',
  templateUrl: './carrossel-slide.component.html',
  styleUrl: './carrossel-slide.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', 'aria-roledescription': 'slide' }
})
export class LkCarrosselSlide {}
