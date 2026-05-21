import { Injectable } from '@angular/core';
import {WikiApiResponse} from './ResponseTemplates/WikiApiResponse';
import {JojoCharacterInfobox} from './ResponseTemplates/JojoCharacterInfobox';
import wtf from 'wtf_wikipedia';
import {catchError, from, map, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JoJoService {

  getStructuredCharacterData(characterName: string): Observable<JojoCharacterInfobox | null> {
    const url = `/api-proxy/rest.php/v1/page/${encodeURIComponent(characterName)}`;

    // 1. Erstelle ein Observable aus dem Fetch-Aufruf
    return from(fetch(url).then(res => {
      if (!res.ok) throw new Error(`API-Fehler: ${res.status}`);
      return res.json() as Promise<WikiApiResponse>;
    })).pipe(
      // 2. Daten transformieren (Parsen mit wtf_wikipedia)
      map((data: WikiApiResponse) => {
        const doc = wtf(data.source);
        const infobox = doc.infobox(0);

        if (infobox) {
          return infobox.json() as JojoCharacterInfobox;
        }
        return null; // Falls keine Infobox existiert
      }),
      // 3. Fehler abfangen
      catchError((error) => {
        console.error("Fehler im Observable-Stream:", error);
        throw error;
      })
    );
  }
}
