import { booleanAttribute, computed, Directive, input, model, signal } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';

/**
 * Base dos campos de formulário: funciona com `[(value)]`, com Reactive Forms e com ngModel
 * (ControlValueAccessor). O componente chama `alterar()` quando a pessoa muda o valor e `tocar()` ao sair.
 */
@Directive()
export abstract class LkControle<T> implements ControlValueAccessor {
  readonly value = model<T>(this.valorInicial());
  readonly desabilitado = input(false, { transform: booleanAttribute });
  private readonly desabilitadoPeloForm = signal(false);
  readonly inativo = computed(() => this.desabilitado() || this.desabilitadoPeloForm());

  private aoMudar: (v: T) => void = () => {};
  private aoTocar: () => void = () => {};

  protected abstract valorInicial(): T;

  writeValue(v: T | null | undefined): void {
    this.value.set(v ?? this.valorInicial());
  }
  registerOnChange(fn: (v: T) => void): void {
    this.aoMudar = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.aoTocar = fn;
  }
  setDisabledState(desabilitado: boolean): void {
    this.desabilitadoPeloForm.set(desabilitado);
  }

  protected alterar(v: T): void {
    this.value.set(v);
    this.aoMudar(v);
  }
  protected tocar(): void {
    this.aoTocar();
  }
}

/** Estado de validação mostrado nos campos. */
export type LkEstado = 'normal' | 'erro' | 'sucesso' | 'aviso';
export type LkTamanho = 'pequeno' | 'medio' | 'grande';
