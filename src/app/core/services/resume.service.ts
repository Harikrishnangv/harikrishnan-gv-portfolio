import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { PROFILE_DATA } from '@core/data/profile.data';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class ResumeService {
  private readonly document = inject(DOCUMENT);
  private readonly toast = inject(ToastService);
  private readonly _modalOpen = signal(false);

  readonly modalOpen = this._modalOpen.asReadonly();

  triggerDownload(): void {
    if (PROFILE_DATA.resumeAvailable) {
      const link = this.document.createElement('a');
      link.href = PROFILE_DATA.resumePdfPath;
      link.download = PROFILE_DATA.resumeDownloadFilename;
      link.click();
      this.toast.show('Downloading Resume_Harikrishnan_GV.pdf');
      return;
    }

    this._modalOpen.set(true);
  }

  closeModal(): void {
    this._modalOpen.set(false);
  }
}
