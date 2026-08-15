import { Component } from '@angular/core';

export type TabName = 'card' | 'highlight' | 'uppercase';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  activeTab: TabName = 'card';

  // Form Models
  cardNumber = '';
  promoCode = '';

  setTab(tab: TabName): void {
    this.activeTab = tab;
  }
}