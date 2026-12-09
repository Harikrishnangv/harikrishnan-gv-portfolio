import { InjectionToken } from '@angular/core';
import { environment } from '@env/environment';

export interface PortfolioRuntimeConfig {
  readonly contactEndpoint: string;
  readonly siteUrl: string;
}

export const PORTFOLIO_CONFIG = new InjectionToken<PortfolioRuntimeConfig>('PORTFOLIO_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    contactEndpoint: environment.contactEndpoint,
    siteUrl: environment.siteUrl,
  }),
});
