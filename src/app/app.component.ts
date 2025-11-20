import { Component, OnInit } from '@angular/core';
import { MeteoService } from './meteo.service'; 

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit { 
  
  weatherData: any; // Pour stocker les données JSON de l'API
  city: string = 'Paris'; // Ville par défaut
  errorMessage: string | null = null;
  
  // 1. Injection de Dépendances: Angular fournit une instance du service
  constructor(private meteoService: MeteoService) { } 

  // ng on Init: lance la première recherche au démarrage
  ngOnInit(): void {
    this.getWeather();
  }

  // 2. Méthode pour appeler le service
  getWeather() {
    this.errorMessage = null; 
    this.weatherData = null; 

    // Appel du service et gestion du flux de données (Observable)
    this.meteoService.getWeatherByCity(this.city).subscribe({
      // Si la requête réussit
      next: (data) => {
        this.weatherData = data;
        console.log('Données météo reçues :', data); 
      },
      // Si la requête échoue (ex: mauvaise clé, ville inconnue)
      error: (err) => {
        // Le code 404 est typique d'une ressource non trouvée (ville inconnue)
        if (err.status === 404) {
          this.errorMessage = `Ville non trouvée : "${this.city}"`;
        } else {
          this.errorMessage = "Une erreur s'est produite lors de la connexion à l'API.";
        }
        this.weatherData = null; // S'assurer que l'ancienne météo disparaisse
      }
    });
  }
}