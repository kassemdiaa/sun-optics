import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'dark' | 'light';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private currentThemeSubject = new BehaviorSubject<Theme>(this.getSavedTheme());
  public currentTheme$ = this.currentThemeSubject.asObservable();

  constructor() {
    this.applyTheme(this.getSavedTheme());
  }

  get currentTheme(): Theme {
    return this.currentThemeSubject.value;
  }

  public isDarkMode(): boolean {
    return this.currentTheme === 'dark';
  }

  private getSavedTheme(): Theme {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return 'dark';
  }

  public setTheme(theme: Theme) {
    localStorage.setItem('theme', theme);
    this.currentThemeSubject.next(theme);
    this.applyTheme(theme);
  }

  public toggleTheme() {
    const nextTheme: Theme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme);
  }

  private applyTheme(theme: Theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }
}
