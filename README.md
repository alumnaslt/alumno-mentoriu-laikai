# Mentorių laikų HTML forma

Čia yra atskira mini forma, kuri nėra prijungta prie pagrindinės `alumnas.lt` svetainės.

## Kas jau padaryta

- Mentorius gali pasirinkti laikus:
  - darbo dienomis `16:00-22:00` kas `30 min`
  - savaitgaliais `08:00-22:00` kas `1 val`
- Viskas prasideda tuščia
- Pasirinkimai siunčiami į vieną `Google Sheet`

## Failai

- `index.html`
  Pati forma
- `google-apps-script.gs`
  Skriptas, kuris priima duomenis ir įrašo juos į Google Sheet

## Kaip naudoti

1. Atsidaryk `index.html`
2. Užpildyk:
   - mentoriaus vardą
   - studijų programą
   - universitetą
3. Pažymėk laikus
4. Spausk `Siųsti laikus`

## Kaip prijungti prie Google Sheet

1. Susikurk naują Google Sheet
2. Eik į `Extensions -> Apps Script`
3. Ištrink ten viską
4. Įklijuok `google-apps-script.gs`
5. Spausk `Deploy -> New deployment`
6. Pasirink `Web app`
7. Access nustatyk taip, kad forma galėtų siųsti duomenis
8. Nukopijuok gautą `Web app URL`
9. Įrašyk jį į HTML failą vieną kartą ir mentoriams jo daugiau nebereikės matyti

## Kaip mentoriui duoti jo nuorodą

Gali siųsti nuorodą su jau užpildytais parametrais:

`index.html?mentorName=Meda&studyProgram=Grafinis%20dizainas&university=VDA%20Kauno%20fakultetas`

Pvz. kiekvienam mentoriui gali nusiųsti jo atskirą HTML nuorodą.

## Kur matysi informaciją

Visi duomenys nuguls į vieną tavo `Google Sheet`, lapą:

`Mentoriu laikai`

Ten bus stulpeliai:

- `submitted_at`
- `mentor_name`
- `study_program`
- `university`
- `period`
- `slot_date`
- `slot_time`
- `notes`
