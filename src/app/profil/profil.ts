import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
nom = 'Fatiha';
prenom: string = 'El Hamdani'; 
email = 'fatihaelhamdani789@gmail.com';
niveau = 'moyenne';
}
