// pdfkit 0.21 ships these without types (@types/pdfkit predates them).
declare module 'pdfkit/standard-fonts/*' {
    const font: { name: string };
    export default font;
}
