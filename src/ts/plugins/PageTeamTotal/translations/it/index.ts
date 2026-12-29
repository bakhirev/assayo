export default `
§ plugin.team_total.sidebar: Informazioni generali
§ plugin.team_total.common.title: Informazioni sul progetto
§ plugin.team_total.workSpeed.title: attività al giorno
§ plugin.team_total.workSpeed.description: Produttività media del team con l'organico attuale
§ plugin.team_total.employment.title: in servizio / cessato
§ plugin.team_total.employment.description: Se un dipendente non ha eseguito nemmeno un commit nell'arco di un mese, è considerato cessato
§ plugin.team_total.common.duration.title: durata totale del lavoro
§ plugin.team_total.common.duration.description: Tempo totale di sviluppo dal primo all'ultimo commit.
§ plugin.team_total.common.location.title: sede centrale
§ plugin.team_total.common.location.description: Località più frequente per l'organico principale attuale.
§ plugin.team_total.common.employees.title: persone nel reparto
§ plugin.team_total.common.employees.description: In base alla previsione dell'organico totale secondo il ritmo di variazione degli ID attività.
§ plugin.team_total.release.title: Informazioni sui release
§ plugin.team_total.release.total.title: release totali
§ plugin.team_total.release.total.description: Un release è un branch con la parola «release». Di norma compaiono negli eventi «auto-merge».
§ plugin.team_total.money.title: Stima del costo di sviluppo
§ plugin.team_total.moneyAll.title: totale
§ plugin.team_total.moneyAll.description: Costi salariali totali, comprese le indennità di ferie e il sovrapagamento per il lavoro nel fine settimana.
§ plugin.team_total.moneyWorked.title: effettivo
§ plugin.team_total.moneyWorked.description: Giorni effettivamente lavorati moltiplicati per lo stipendio medio.
§ plugin.team_total.moneyLosses.title: possibile sovrapagamento
§ plugin.team_total.moneyLosses.description: Giorni lavorativi retribuiti in cui non ci sono stati commit.
§ plugin.team_total.weekendPayment.title: lavoro nel fine settimana
§ plugin.team_total.weekendPayment.description: Sovrapagamento totale per il lavoro nel fine settimana.
§ plugin.team_total.moneySpeed.title: al mese
§ plugin.team_total.moneySpeed.description: Importo salariale previsto con l'organico attuale, esclusi tasse, ammortamento delle attrezzature e costi correlati.
§ plugin.team_total.forecastingMoneyAll.title: costi del progetto nel tempo
§ plugin.team_total.additionalMoney.title: Stima dei possibili costi aggiuntivi
§ plugin.team_total.forecastingMoneyAll.description: Possibile importo salariale nel tempo per tutti i dipendenti potenziali del reparto che non sono presenti nei log ma che avrebbero potuto esserci (in base alla numerazione degli ID attività nel tracker delle attività).
§ plugin.team_total.moneyDevice.title: spese per le attrezzature
§ plugin.team_total.moneyDevice.description: Possibile importo speso per allestire le postazioni di lavoro (acquisto di tecnica, mobili, pagamento dei servizi di comunicazione e simili) nel tempo per tutti i dipendenti potenziali del reparto, compresi quelli che non figurano nei log ma che avrebbero potuto esserci.
§ plugin.team_total.moneyLicence.title: spese per le licenze (comprese le sottoscrizioni di IA)
§ plugin.team_total.moneyLicence.description: Possibile importo speso per l'acquisto di licenze e sottoscrizioni necessarie allo svolgimento delle attività lavorative nel tempo per tutti i dipendenti potenziali del reparto, compresi quelli che non figurano nei log ma che avrebbero potuto esserci.
§ plugin.team_total.description1: I *giorni-persona* sono il lavoro di un dipendente durante un giorno lavorativo. Ad esempio, in un giorno di calendario, un team di tre dipendenti produce un volume di lavoro di tre giorni-persona.
§ plugin.team_total.description2: I *giorni di assenza* includono solo i giorni lavorativi in cui si sarebbero potuti eseguire commit. Fine settimana, festività e ferie non sono inclusi nel calcolo.
§ plugin.team_total.description3: La scheda *in servizio / cessato* mostra i dipendenti effettivamente coinvolti in modo continuativo nel lavoro. Inoltre esistono gli «assistenti» — di solito persone con una specializzazione diversa che possono occasionalmente eseguire commit nel progetto.
§ plugin.team_total.description4: Il *sovrapagamento* include solo i giorni lavorativi in cui si sarebbero potuti eseguire commit. Fine settimana, festività e ferie non sono inclusi nel calcolo. Per questo sovrapagamento + costo effettivo != totale. Il costo totale include i pagamenti per fine settimana, festività e ferie.
§ plugin.team_total.description5: Il *lavoro nel fine settimana* è calcolato con un coefficiente x2 rispetto alla retribuzione di un giorno normale. Sopra è mostrato solo il sovrapagamento (x1), perché il fatto stesso dello straordinario non è rilevante in questo contesto. Non stiamo osservando la velocità di consumo del budget. Stiamo osservando il sovrapagamento quando aumenta la velocità di lavoro.
`;
