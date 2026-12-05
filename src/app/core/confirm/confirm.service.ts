import { Dialog } from '@angular/cdk/dialog';
import { inject, Injectable } from '@angular/core';
import { ConfirmDialog, ConfirmOptions } from './confirm-dialog/confirm-dialog';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly dialog = inject(Dialog);

  confirm(options: ConfirmOptions): Observable<boolean> {
    const ref = this.dialog.open<boolean, ConfirmOptions, ConfirmDialog>(ConfirmDialog, {
      data: options,
      role: 'alertdialog',
      ariaLabel: options.title,
      backdropClass: 'confirm-backdrop',
    });

    return ref.closed.pipe(map((result) => result === true));
  }
}
