import { Component, inject, input, HostBinding, signal } from '@angular/core';
import { switchMap, filter } from 'rxjs/operators';
import { JoJoService } from '../jo-jo-service';
import { toObservable } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-character-preview',
  standalone: false,
  templateUrl: './character-preview.html',
  styleUrl: './character-preview.css',
})
export class CharacterPreview {
  name = input<string>();
  private jojoService = inject(JoJoService);

  // Signal für den Dark Mode Status (Standard: aus)
  isDarkMode = signal<boolean>(false);

  // Bindet die CSS-Klasse 'dark-theme' an das Host-Element (<app-character-preview>)
  @HostBinding('class.dark-theme') get darkThemeClass() {
    return this.isDarkMode();
  }

  characterData$ = toObservable(this.name).pipe(
    filter((characterName): characterName is string => !!characterName),
    switchMap(characterName => this.jojoService.getStructuredCharacterData(String(characterName || '')))  );

  // Methode zum Umschalten
  toggleDarkMode(): void {
    this.isDarkMode.update(current => !current);
  }
}
