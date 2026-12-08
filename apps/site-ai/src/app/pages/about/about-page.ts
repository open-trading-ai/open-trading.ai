import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-about-page',
  imports: [RouterLink],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  protected readonly urls = siteUrls;
}
