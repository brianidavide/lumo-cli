import { describe, expect, it } from 'vitest';

import { languageOf, wrongLanguage } from '../src/agent/lang.js';

describe('language of a text', () => {
    it('tells the common languages and Chinese apart, and stays out when unsure', () => {
        expect(languageOf('quanti grammi sono 3/4 di tazza di farina? sto facendo una ricetta americana che non è facile')).toBe('it');
        expect(languageOf('Fix the file in place of a new call, as it does not exist. Please reference the tool documentation.')).toBe('en');
        expect(languageOf('我已经修复了这个问题，现在测试全部通过了，性能也提高了很多。')).toBe('cjk');
        expect(languageOf('ok `npm test` 3/3')).toBeUndefined();
    });

    it('ignores code and file names, and requests that name a language', () => {
        expect(wrongLanguage('sistema il test che non passa e dimmi qual è la causa del problema', 'Fatto: il test passa.\n```\nthe and is are of to with not this that\n```')).toBeUndefined();
        expect(wrongLanguage('rispondimi in inglese: che cosa fa questa funzione e per quale motivo è lenta', 'This function is slow because it is called in a loop and the result of each call is not kept.')).toBeUndefined();
        expect(wrongLanguage('perché questa funzione è lenta? dimmi la causa e come si può fare per correggerla', 'This function is slow because it is called in a loop and the result of each call is not kept.')).toEqual({ want: 'it', got: 'en' });
    });

    it('knows an Italian request that shares many words with Spanish (con, una, al)', () => {
        const request =
            "Dagli appunti in `appunti.md` scrivi il regolamento interno per l'uso dei portatili aziendali, da far firmare ai dipendenti. " +
            'Deve stare in due pagine al massimo, con titoli chiari, un elenco puntato delle regole e una tabella con chi fa cosa. ' +
            'Salvalo come `regolamento.docx`.\n\nQuando hai finito rispondi con una riga.';
        expect(wrongLanguage(request, 'Done: I saved `regolamento.docx` to the working directory, with sections, bulleted rules, and a table of responsibilities.')).toEqual({ want: 'it', got: 'en' });
        expect(wrongLanguage(request, 'Fatto: `regolamento.docx` creato dagli appunti, con titoli, regole puntate e tabella dei ruoli.')).toBeUndefined();
    });
});
