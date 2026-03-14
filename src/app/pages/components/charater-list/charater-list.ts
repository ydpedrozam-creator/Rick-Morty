import { Component, OnInit } from '@angular/core';
import { CharacterServices } from '../../../core/service/CharacterServices';
import { finalize } from 'rxjs';
import { Characters } from '../../../core/models/characters';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-charater-list',
  imports: [CommonModule],
  templateUrl: './charater-list.html',
  styleUrl: './charater-list.css',
})
export class CharaterList implements OnInit {

  pagenumber: number = 1;
isloading: boolean = true;
  characters: Characters | undefined;

  constructor(private characterService: CharacterServices) { }
  ngOnInit(): void {
    this.getCharacters();
  }

  getCharacters() : void {
    this.characterService
    .getCharacters(this.pagenumber).pipe(
      finalize(() => this.isloading = false)
    )
    .subscribe(
      (response) => {
        this.characters = response;
      this.pagenumber++;
      },
      (error) => {
        console.error('Error en la petición:', error);
      }
    )
  }

}
