import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DashboardService } from '../../service/dashboard';
import { StatisticsModel } from '../../models/statisticsModel';
import { BestSellerModel } from '../../models/bestSellersModel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  statistics: StatisticsModel | null = null;
  bestSellers: BestSellerModel[] = [];
  showBestSellers = false;

  taxRate: number = 14;
  shippingPrice: number = 50;
  isSavingSettings = false;
  settingsSuccessMessage = '';
  settingsErrorMessage = '';

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) { }

  ngOnInit(): void {
    this.getStatistics();
    this.getSettings();
  }

  getStatistics() {
    this.dashboardService.getStatistics().subscribe({
      next: (data) => {
        this.statistics = data;
        this.cdr.detectChanges();
      },
      error: (err) => { console.log(err); }
    });

    this.dashboardService.getBestSellers().subscribe({
      next: (data) => {
        this.bestSellers = data;
        this.cdr.detectChanges();
      },
      error: (err) => { console.log(err); }
    });
  }

  getSettings() {
    this.dashboardService.getSettings().subscribe({
      next: (data) => {
        if (data) {
          this.taxRate = data.taxRate;
          this.shippingPrice = data.shippingPrice;
        }
        this.cdr.detectChanges();
      },
      error: (err) => { console.log(err); }
    });
  }

  saveSettings() {
    this.settingsSuccessMessage = '';
    this.settingsErrorMessage = '';
    this.isSavingSettings = true;

    this.dashboardService.updateSettings({
      taxRate: Number(this.taxRate),
      shippingPrice: Number(this.shippingPrice)
    }).subscribe({
      next: (res: any) => {
        this.isSavingSettings = false;
        this.settingsSuccessMessage = res.message || 'Tax & Shipping settings saved successfully!';
        setTimeout(() => {
          this.settingsSuccessMessage = '';
          this.cdr.detectChanges();
        }, 3000);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isSavingSettings = false;
        this.settingsErrorMessage = err.error?.message || 'Failed to update settings.';
        this.cdr.detectChanges();
      }
    });
  }
}
