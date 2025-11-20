import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
// 1. Importez le module pour les requêtes HTTP
import { HttpClientModule } from '@angular/common/http'; 

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule, 
    HttpClientModule // 2. Ajoutez-le ici
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }