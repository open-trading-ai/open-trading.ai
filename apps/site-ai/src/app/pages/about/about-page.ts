import { Component } from '@angular/core';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-about-page',
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  protected readonly urls = siteUrls;
}
