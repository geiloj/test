import {InfoboxValue} from './InfoboxValue';

export interface JojoCharacterInfobox {
  title?: InfoboxValue;
  affiliation?: InfoboxValue;
  age?: InfoboxValue;
  alias?: InfoboxValue;
  animedebut?: InfoboxValue;
  birthday?: InfoboxValue;
  birthplace?: InfoboxValue;
  colors?: InfoboxValue;
  family?: InfoboxValue;
  gamedebut?: InfoboxValue;
  goals?: InfoboxValue;
  height?: InfoboxValue;
  intelligence?: InfoboxValue;
  ja_kanji?: InfoboxValue;
  ja_romaji?: InfoboxValue;
  mangadebut?: InfoboxValue;
  mangafinal?: InfoboxValue;
  residence?: InfoboxValue;
  seiyuu?: InfoboxValue;
  species?: InfoboxValue;
  status?: InfoboxValue;
  voiceactor?: InfoboxValue;

  // Falls es doch mal ein unerwartetes Feld gibt, wirft TS keinen Fehler:
  [key: string]: InfoboxValue | undefined;
}
