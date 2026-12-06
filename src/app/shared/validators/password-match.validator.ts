import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const compararSenhas: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const senha = control.get('senha');
  const confirmacao = control.get('confirmacao');

  return senha && confirmacao && senha.value === confirmacao.value
    ? null
    : { senhasDiferentes: true };
};
