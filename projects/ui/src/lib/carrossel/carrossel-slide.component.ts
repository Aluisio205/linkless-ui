import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Um slide do `lk-carrossel`. Com `titulo` ou `texto`, mostra a legenda sobre a imagem
 * (DSGOV: carrossel com texto); `legenda="abaixo"` põe o texto embaixo, fora da imagem.
 */
@Component({
  selector: 'lk-carrossel-slide',
  imports: [NgTemplateOutlet],
  templateUrl: './carrossel-slide.component.html',
  styleUrl: './carrossel-slide.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', 'aria-roledescription': 'slide', '[class.abaixo]': "legenda() === 'abaixo'" }
})
export class LkCarrosselSlide {
  readonly titulo = input('');
  readonly texto = input('');
  readonly legenda = input<'sobre' | 'abaixo'>('sobre');
}
