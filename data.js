const meldingen = [

/* ===================== POLITIE – ALARM / INBRAAK / OVERVAL ===================== */

{ code:"pcib", naam:"Inbraaksalarm PAC", info:"Inbraakalarm via particuliere alarmcentrale.", vragen:[
"Wat voor soort pand betreft het?",
"Meerdere zones aanwezig?",
"Gaat het alarm op meerdere zones af?",
"Zijn er camerabeelden beschikbaar?",
"Zijn verdachte(n) zichtbaar? Signalement / wapens?",
"Wijze van binnentreden bekend?",
"Aantal uitgangen van het pand?",
"Is de sleutelhouder onderweg? (vaak fictief)"
], acties:["Controleer mogelijke vlucht via systemen"]},

{ code:"ovpa", naam:"Overvalalarm PAC", info:"Overvalmelding via particuliere alarmcentrale.", vragen:[
"Betreft het een winkel, bedrijf of woning?",
"Is de overval nog gaande?",
"Aantal verdachten?",
"Signalement verdachte(n)?",
"Wapens gezien?",
"Zijn er gewonden?"
], acties:["Direct opschalen","Eenheden met spoed sturen"]},

{ code:"anpr", naam:"ANPR-hit", info:"Automatische kentekenherkenning geeft een hit.", vragen:[
"Welk kenteken betreft het?",
"Reden van de hit?",
"Huidige locatie?",
"Rijrichting?",
"Aantal inzittenden?"
], acties:["Eenheden informeren"]},

/* ===================== DIEFSTAL / INBRAAK ===================== */

{ code:"bzds", naam:"Diefstal", info:"Melding van diefstal zonder geweld.", vragen:[
"Wat is weggenomen?",
"Waar vond de diefstal plaats?",
"Wanneer ontdekt?",
"Verdachte gezien?",
"Camerabeelden aanwezig?"
], acties:["Aangifte opnemen"]},

{ code:"dsbr", naam:"Beroving", info:"Diefstal onder bedreiging of geweld.", vragen:[
"Waar heeft de beroving plaatsgevonden?",
"Tijdstip?",
"Aantal verdachten?",
"Signalement?",
"Wapens gebruikt?",
"Is slachtoffer gewond?"
], acties:["Eenheid sturen","Ambulance indien nodig"]},

{ code:"dsgd", naam:"Diefstal goederen", info:"Diefstal van goederen.", vragen:[
"Welke goederen zijn gestolen?",
"Waar?",
"Wanneer?",
"Waarde van de goederen?",
"Verdachte(n)?"
], acties:["Aangifte opnemen"]},

{ code:"dsol", naam:"Oplichting", info:"Melding van oplichting of fraude.", vragen:[
"Hoe heeft de oplichting plaatsgevonden?",
"Wanneer?",
"Bedrag?",
"Gegevens van verdachte?",
"Banktransactie gedaan?"
], acties:["Aangifte opnemen"]},

{ code:"dsva", naam:"Diefstal vaartuig", info:"Vaartuig als gestolen opgegeven.", vragen:[
"Wat voor vaartuig?",
"Registratienummer?",
"Waar lag het vaartuig?",
"Wanneer voor het laatst gezien?",
"Track & trace aanwezig?"
], acties:["Signalering vaartuig"]},

{ code:"dsvo", naam:"Diefstal voertuig", info:"Voertuig als gestolen opgegeven.", vragen:[
"Soort voertuig?",
"Kenteken?",
"Kleur / kenmerken?",
"Laatste locatie?",
"Wanneer voor het laatst gezien?"
], acties:["Signalering voertuig"]},

{ code:"dswd", naam:"Winkeldiefstal", info:"Diefstal gepleegd in winkel.", vragen:[
"Welke winkel?",
"Wat is weggenomen?",
"Is verdachte nog aanwezig?",
"Signalement?",
"Beveiliging ter plaatse?"
], acties:["Eenheid aansturen"]},

{ code:"dszr", naam:"Zakkenrollerij", info:"Diefstal uit zak of tas.", vragen:[
"Waar gebeurde het?",
"Wat is gestolen?",
"Tijdstip?",
"Verdachte gezien?",
"Drukke locatie?"
], acties:["Surveillance informeren"]},

{ code:"ibbd", naam:"Inbraak bedrijf/instelling", info:"Inbraak bij bedrijf of instelling.", vragen:[
"Is de inbraak gaande?",
"Schade zichtbaar?",
"Wat is weggenomen?",
"Camerabeelden?",
"Verdachte(n)?"
], acties:["Eenheid sturen"]},

{ code:"ibvo", naam:"Inbraak voertuig", info:"Inbraak in een voertuig.", vragen:[
"Soort voertuig?",
"Waar geparkeerd?",
"Schade?",
"Wat is weggenomen?",
"Verdachte gezien?"
], acties:["Aangifte opnemen"]},

{ code:"inwn", naam:"Inbraak woning", info:"Inbraak in woning.", vragen:[
"Is de inbraak gaande of gepleegd?",
"Is er iemand in de woning?",
"Wijze van binnentreden?",
"Buit weggenomen?",
"Camerabeelden?"
], acties:["Eenheid sturen"]},

/* ===================== OVERVAL ===================== */

{ code:"ovbd", naam:"Overval bedrijf/instelling", info:"Overval op bedrijf of instelling.", vragen:[
"Is de overval nog gaande?",
"Aantal verdachten?",
"Wapens?",
"Buit?",
"Gewonden?"
], acties:["Direct opschalen"]},

{ code:"ovvo", naam:"Overval voertuig/vaartuig", info:"Overval op voertuig of vaartuig.", vragen:[
"Soort voertuig/vaartuig?",
"Locatie?",
"Aantal verdachten?",
"Wapens?",
"Vluchtrichting?"
], acties:["Eenheden informeren"]},

{ code:"ovwn", naam:"Overval woning", info:"Overval in een woning.", vragen:[
"Is de overval nog gaande?",
"Aantal verdachten?",
"Wapens?",
"Zijn bewoners gewond?"
], acties:["Direct opschalen"]},

/* ===================== VERNIELING ===================== */

{ code:"vngb", naam:"Vernieling gebouw", info:"Vernieling aan gebouw.", vragen:[
"Welk gebouw?",
"Wat is vernield?",
"Wanneer gebeurd?",
"Verdachte gezien?"
], acties:["Aangifte opnemen"]},

{ code:"vngd", naam:"Vernieling goederen", info:"Vernieling van goederen.", vragen:[
"Welke goederen?",
"Waarde?",
"Wanneer?",
"Verdachte?"
], acties:["Aangifte opnemen"]},

{ code:"vngf", naam:"Graffiti", info:"Graffiti of bekladding.", vragen:[
"Locatie?",
"Tekst/afbeelding?",
"Wanneer ontdekt?",
"Camera's aanwezig?"
], acties:["Melding registreren"]},

/* ===================== OVERLAST / CONFLICT ===================== */

{ code:"plvm", naam:"Vermissing", info:"Persoon vermist.", vragen:[
"Wie wordt vermist?",
"Leeftijd?",
"Wanneer voor het laatst gezien?",
"Kleding?",
"Bijzonderheden?"
], acties:["Opschaling overwegen"]},

{ code:"cf", naam:"Conflict", info:"Conflict tussen personen.", vragen:[
"Waar?",
"Wat is de aard van het conflict?",
"Aantal betrokkenen?",
"Is er dreiging?"
], acties:["Eenheid sturen"]},

{ code:"cfbr", naam:"Burenruzie", info:"Conflict tussen buren.", vragen:[
"Wat is de aanleiding?",
"Hoe lang speelt dit?",
"Is er agressie?",
"Eerdere meldingen?"
], acties:["Eenheid sturen"]},

{ code:"lmda", naam:"Agressieve dieren", info:"Dier vertoont agressief gedrag.", vragen:[
"Welk dier?",
"Locatie?",
"Is iemand gewond?",
"Eigenaar bekend?"
], acties:["Dierenhulp inschakelen"]},

/* ===================== OVERLAST ===================== */

{ code:"olgl", naam:"Overlast geluid", info:"Geluidsoverlast.", vragen:[
"Wat voor geluid?",
"Locatie?",
"Tijdstip?",
"Hoe lang al?"
], acties:["Handhaving informeren"]},

{ code:"olje", naam:"Overlast jeugd", info:"Overlast veroorzaakt door jeugd.", vragen:[
"Locatie?",
"Aantal personen?",
"Wat doen zij?",
"Is er schade?"
], acties:["Surveillance sturen"]},

{ code:"olps", naam:"Overlast persoon", info:"Overlast door persoon.", vragen:[
"Signalement?",
"Wat doet de persoon?",
"Locatie?",
"Dreiging?"
], acties:["Eenheid sturen"]},

{ code:"olvk", naam:"Overlast verkeer", info:"Verkeersoverlast.", vragen:[
"Waar?",
"Wat is de overlast?",
"Is het gevaarlijk?"
], acties:["Verkeershandhaving"]},

{ code:"olvu", naam:"Overlast vuurwerk", info:"Overlast door vuurwerk.", vragen:[
"Locatie?",
"Wanneer?",
"Is er gevaar?",
"Verdachte gezien?"
], acties:["Handhaving informeren"]},

/* ===================== VERKEER / ONGEVALLEN ===================== */

{ code:"wvoi", naam:"Onder invloed", info:"Bestuurder mogelijk onder invloed.", vragen:[
"Locatie?",
"Soort voertuig?",
"Is bestuurder nog ter plaatse?",
"Gevaar voor anderen?"
], acties:["Eenheid sturen"]},

{ code:"wvav", naam:"Aso-rijgedrag", info:"Asociaal rijgedrag.", vragen:[
"Wat voor rijgedrag?",
"Kenteken?",
"Locatie?",
"Rijrichting?"
], acties:["Eenheid informeren"]},

{ code:"wvsr", naam:"Spookrijder", info:"Voertuig rijdt tegen verkeer in.", vragen:[
"Locatie?",
"Soort voertuig?",
"Rijrichting?",
"Snelheid?"
], acties:["Direct opschalen"]},

{ code:"vpo", naam:"Verlaten plaats ongeval", info:"Bestuurder heeft plaats ongeval verlaten.", vragen:[
"Wat is er gebeurd?",
"Kenteken bekend?",
"Schade/letsel?",
"Vluchtrichting?"
], acties:["Opsporing starten"]},

/* ===================== GEWELD ===================== */

{ code:"gw", naam:"Geweld", info:"Algemeen geweldsincident.", vragen:[
"Wat is er gebeurd?",
"Locatie?",
"Aantal betrokkenen?",
"Is er letsel?"
], acties:["Eenheid sturen"]},

{ code:"gwbd", naam:"Bedreiging", info:"Bedreiging geuit.", vragen:[
"Wat is gezegd of gedaan?",
"Door wie?",
"Tegen wie?",
"Is er directe dreiging?"
], acties:["Aangifte opnemen"]},

{ code:"gwgz", naam:"Gijzeling", info:"Persoon wordt tegen wil vastgehouden.", vragen:[
"Waar?",
"Aantal gijzelaars?",
"Aantal verdachten?",
"Wapens?"
], acties:["Zware opschaling"]},

{ code:"gwmh", naam:"Mishandeling", info:"Fysiek geweld.", vragen:[
"Slachtoffer?",
"Verdachte?",
"Locatie?",
"Is er letsel?"
], acties:["Eenheid sturen"]},

{ code:"gwontv", naam:"Ontvoering", info:"Persoon is ontvoerd.", vragen:[
"Wie?",
"Wanneer?",
"Waar?",
"Verdachte(n)?"
], acties:["Zware opschaling"]},

{ code:"gwsc", naam:"Schiet- of steekpartij", info:"Zeer ernstig geweldsincident.", vragen:[
"Wat is er gebeurd?",
"Locatie?",
"Aantal slachtoffers?",
"Aantal verdachten?"
], acties:["Directe noodprocedure"]}

];
