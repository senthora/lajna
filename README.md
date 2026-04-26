# Lajna

Lajna je jednostavna web aplikacija koja odgovara na jedno konkretno pitanje:

> Smije li tvoj pas trčati bez povodnika točno tu gdje stojiš?

Aplikacija prikazuje kartu grada Zagreba i koristi trenutnu lokaciju korisnika (ili odabranu točku na karti) kako bi utvrdila nalazi li se korisnik unutar blizine službeno označenog prostora za pse.

Cilj je brzo i jasno informirati korisnika nalazi li se na mjestu gdje se nalazi označeni prostor za pse, koristeći javno dostupne podatke Grada Zagreba.

## Kako radi

Aplikacija koristi službene javne podatke Grada Zagreba o lokacijama namijenjenima psima.

1. Učitava podatke o označenim prostorima za pse (GeoJSON).
2. Pokušava dohvatiti trenutnu lokaciju korisnika putem preglednika.
3. Ako lokacija nije dostupna, korisnik može odabrati točku klikom na kartu.
4. Izračunava udaljenost između odabrane lokacije i najbliže lokacije za pse.
5. Ako se korisnik nalazi unutar definiranog radijusa (≈50 m), prikazuje pozitivan odgovor.
6. U suprotnom, prikazuje da se korisnik ne nalazi u označenom prostoru za pse.

## Tehnologija

- React
- Leaflet (putem React Leaflet biblioteke)
- Turf.js za geografske izračune (udaljenost između točaka)
- Browser Geolocation API za dohvat lokacije korisnika

## Lokalni razvoj

Za pokretanje aplikacije lokalno:

```sh
npm install
npm run dev
```

## Licenca

Distribuira se pod MIT licencom.
