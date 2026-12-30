import {Component} from '@angular/core';
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-campaign-section',
  standalone: true,
  imports: [
    RouterLink,
  ],
  templateUrl: './campaign-section.component.html',
  styleUrl: './campaign-section.component.scss'
})
export class CampaignSectionComponent {

}
