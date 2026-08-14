import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideCheck, LucideDynamicIcon } from '@lucide/angular';
import { NotificationService } from '../../../core/catalog/notification.service';
import { noticeIcon } from '../../../core/utils/notice-icon';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [LucideCheck, LucideDynamicIcon, PageHeaderComponent],
  templateUrl: './notifications.component.html',
})
export class NotificationsComponent {
  private readonly router = inject(Router);
  readonly notices = inject(NotificationService);
  readonly iconFor = noticeIcon;

  openNotice(link: string, id: number): void {
    this.notices.markRead(id);
    void this.router.navigateByUrl(link);
  }
}
