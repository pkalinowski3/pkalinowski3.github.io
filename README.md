# Portfolio

Strona używa Jekylla, który podczas publikacji na GitHub Pages składa treść Markdown ze strukturą z `_includes/`. Punktem wejścia jest `index.html`.

- `assets/sections/` — profil i treść zakładek w Markdownu
- `assets/sections/_projects/` — jeden plik Markdown na projekt. Pola `goal`, `use_case` i `contribution` zawierają treść widoku szczegółów. Cel projektu jest też opisem na kafelku. Lista numerowana pod nagłówkiem YAML określa etapy diagramu.
- `assets/css/`, `assets/js/`, `assets/images/`, `assets/fonts/` — style, skrypty, obrazy i miejsce na lokalne czcionki

Zdjęcie obok nazwiska w nagłówku wczytuje się z `assets/images/profile.jpg`.

Podgląd lokalny uruchom poleceniem `jekyll serve` w katalogu repozytorium i otwórz `http://localhost:4000`.
