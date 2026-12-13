// Configurazione degli strumenti della skill per la direzione (incarichi 07 e 09).
export default {
  sorgenti: {
    token: 'tokens.css',
    css: ['componenti.css', 'pagina.css', 'catalogo.css'],
    html: ['index.html', 'catalogo.html', 'prova-de.html'],
    script: ['sessione.js', 'pagina.js', 'catalogo.js'],
    perElemento: ['--i', '--l', '--a', '--scala', '--n'],
    vincoli: {},
    soglie: ['40rem', '64rem', '63.99rem', '39.99rem', '47.99rem', '29.99rem', '30rem', '39.99rem'],
  },
  lingua: 'en',
  attesa: 600,
};
