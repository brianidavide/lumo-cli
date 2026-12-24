/**
 * Lumo sees its earlier reasoning between NOTES_OPEN and NOTES_CLOSE (see workingNotes) and sometimes
 * copies the form in its own message, although told not to. That text is reasoning, not answer: this
 * takes it out while the answer streams in. A block never closed runs to the end of the message.
 */
export const NOTES_OPEN = '[my working notes]';
export const NOTES_CLOSE = '[/my working notes]';

export class NotesFilter {
    private held = '';
    private inside = false;
    private afterBlock = false;
    /** What was taken out. */
    notes = '';

    /** The part of the text so far that can be shown. */
    push(chunk: string): string {
        this.held += chunk;
        let shown = '';
        for (;;) {
            const mark = this.inside ? NOTES_CLOSE : NOTES_OPEN;
            const at = this.held.indexOf(mark);
            if (at < 0) {
                const keep = partial(this.held, mark);
                shown += this.out(this.held.slice(0, this.held.length - keep));
                this.held = this.held.slice(this.held.length - keep);
                return shown;
            }
            shown += this.out(this.held.slice(0, at));
            this.held = this.held.slice(at + mark.length);
            if (this.inside) this.afterBlock = true;
            this.inside = !this.inside;
        }
    }

    /** The message is over: what was held back in case it was the start of a mark. */
    end(): string {
        const rest = this.out(this.held);
        this.held = '';
        return rest;
    }

    private out(text: string): string {
        if (this.inside) {
            this.notes += text;
            return '';
        }
        if (!this.afterBlock) return text;
        const t = text.trimStart();
        if (t) this.afterBlock = false;
        return t;
    }
}

/** How many characters at the end of the text could be the start of the mark. */
function partial(text: string, mark: string): number {
    for (let n = Math.min(text.length, mark.length - 1); n > 0; n--) if (text.endsWith(mark.slice(0, n))) return n;
    return 0;
}

export function splitNotes(text: string): { text: string; notes: string } {
    const f = new NotesFilter();
    const shown = f.push(text) + f.end();
    return { text: shown, notes: f.notes.trim() };
}
