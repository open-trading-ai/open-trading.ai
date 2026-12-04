import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: { '(keydown.escape)': 'closeMenu(menuToggle()?.nativeElement)' },
})
export class SiteHeader {
  protected readonly urls = siteUrls;
  protected readonly menuOpen = signal(false);
  protected readonly menuToggle =
    viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(button?: HTMLButtonElement): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      button?.focus();
    }
  }
}
