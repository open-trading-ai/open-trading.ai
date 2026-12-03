import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-community-page',
  imports: [RouterLink],
  templateUrl: './community-page.html',
  styleUrl: './community-page.scss',
})
export class CommunityPage {
  protected readonly urls = siteUrls;
}
