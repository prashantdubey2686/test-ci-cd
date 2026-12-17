
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';


export const passwordMismatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
    const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {debugger
    return null;
  }

  return password === confirmPassword
    ? null
    : { passwordMismatch: true };
}

