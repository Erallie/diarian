import { Notice } from 'obsidian';

export enum Unit {
    day = "day",
    week = "week",
    month = "month",
    year = "year"
};

export const enum ViewType {
    calendarView = 'calendarView',
    onThisDayView = 'onThisDayView'
}

export const getTimeSpanTitle = (number: number, unit: Unit) =>
    `${number} ${unit}${number > 1 ? "s" : ""}`;


export const enum logLevel {
    log = "log",
    info = "info",
    warn = "warn",
    error = "error"
}
/* export const DEFAULTS = {
    format: 'YYYY-MM-DD'
} */
export const DEFAULT_FORMAT = 'YYYY-MM-DD';
export const DEFAULT_REVIEW_DATE_FORMAT = 'LL';

export function printToConsole(level: logLevel, message: string | DocumentFragment, noNotice?: boolean) {
    const text = typeof message === 'string' ? message : message.textContent;
    if (level === logLevel.error) console.error(`[Diarian] error: ${text}`);
    if (level === logLevel.warn) console.warn(`[Diarian] warning: ${text}`);
    if (!noNotice) new Notice(message);
}
