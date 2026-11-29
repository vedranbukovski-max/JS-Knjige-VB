# Osobna knjižnica

Ova aplikacija izrađena pomoću Visual Studio Code-a omogućuje upis, promjenu stanja i brisanje knjiga, i to bez ponovnog učitavanja.

svaki zapis sadržava:
1. ID (nije prikazan)
2. Naslov
3. Autor
4. Godinu objave
5. Žanr
6. Je li pročitan (nije obavezan, ako je precrtan je)

Kako biste unijeli ispravni zapis, morate voditi računa o sljedećem:
1. Sva polja osim kućice "Pročitano" mora biti ispunjeno nečime.
2. Naslov i autor moraju imati barem dva znaka upisana.
3. Godina objave mora biti broj, specifično cijeli broj između 0 i 9999.
4. Knjige moraju imati različite naslove.

## Kako pokrenuti

Za pokretanje aplikacije potrebno je otvoriti projekt u Visual studio code-u, otvoriti terminal, u njemu napisati "./tailwindcss.exe -i src/input.css -o dist/output.css --watch", otvoriti index.html datoteku te desnim klikom na nju otići na "Open with Live server" (pod uvjetom da je ekstenzija od prije instalirana).