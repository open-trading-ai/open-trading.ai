import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly urls = siteUrls;
  protected readonly demoSrc = this.sanitizer.bypassSecurityTrustResourceUrl(
    siteUrls.demo,
  );

  protected readonly features = [
    {
      title: 'Charts & exchanges',
      body: 'Multi-exchange OHLC, order book, and watchlists in one workstation — not a single-venue toy chart.',
    },
    {
      title: 'AI workflows',
      body: 'Plans, patterns, and chat that sit next to the tape. Useful when grounded; honest when they are not.',
    },
    {
      title: 'Self-host & desktop',
      body: 'Docker stack or desktop build. Your keys, your Postgres, your hybrid ports — not a black-box SaaS lock-in.',
    },
    {
      title: 'Source-available',
      body: 'BUSL today: read it, run it, contribute. Commercial redistribution has rules — we say that up front.',
    },
  ] as const;
}
