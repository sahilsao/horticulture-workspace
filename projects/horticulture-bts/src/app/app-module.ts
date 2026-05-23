import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ClarityModule } from '@clr/angular';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { registerIcons } from '././icons-registry';
registerIcons();
import { Header } from './components/header/header';
import { VerticalSidenav } from './components/vertical-sidenav/vertical-sidenav';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [App, Header, VerticalSidenav, Footer],
  imports: [BrowserModule, AppRoutingModule, BrowserAnimationsModule, ClarityModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
