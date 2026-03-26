import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function textOnlyValidator(): ValidatorFn {
  const regex = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ ]+$/;

  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value || '').trim();
    if (!value) return null;
    return regex.test(value) ? null : { textOnly: true };
  };
}
