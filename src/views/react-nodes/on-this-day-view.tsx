import { StrictMode } from "react";
import { App, IconName, ItemView, WorkspaceLeaf, TFile, View, moment } from "obsidian";
import { Root, createRoot } from "react-dom/client";
import type Diarian from 'src/main';
import { ViewType, printToConsole, logLevel } from 'src/constants';
import { getPriorNotes, getMoment, isSameDay, getModifiedFolderAndFormat } from "src/get-daily-notes";
import { TimeSpan } from './time-span';


interface ContainerProps {
    view: View;
    plugin: Diarian;
    app: App;
    referenceDate?: Date;
    noteDateFormat?: string;
}

export class OnThisDayView extends ItemView {
    root: Root | null = null;
    plugin: Diarian;
    app: App;

    constructor(leaf: WorkspaceLeaf, plugin: Diarian, app: App) {
        super(leaf);
        this.plugin = plugin;
        this.app = app;
    }

    getViewType() {
        return ViewType.onThisDayView;
    }

    getDisplayText() {
        return "On this day";
    }

    getIcon(): IconName {
        return 'lucide-history';
    }

    async onOpen() {
        this.root = createRoot(this.containerEl.children[1]);
        this.root.render(
            <StrictMode>
                <div className='on-this-day-container'>
                    <h1>On this day...</h1>
                    <OnThisDayNotes
                        view={this}
                        plugin={this.plugin}
                        app={this.app}
                        referenceDate={this.plugin.settings.onThisDaySyncSelectedDate ? this.plugin.calendarSelectedDate : undefined}
                        noteDateFormat={this.plugin.settings.onThisDayShowNoteDates ? this.plugin.settings.onThisDayNoteDateFormat : undefined}
                    />
                </div>
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }


    refresh(plugin: Diarian) {
        this.plugin = plugin;
        void Promise.all([this.onClose(), this.onOpen()]).catch(error =>
            printToConsole(logLevel.error, `Could not refresh view: ${error}`));
    }

}


export const OnThisDayNotes = ({ view, plugin, app, referenceDate, noteDateFormat }: ContainerProps) => {
    const referenceMoment = moment(referenceDate);
    let filteredNotes = getPriorNotes(plugin.dailyNotes, plugin, referenceMoment);
    if (!filteredNotes || filteredNotes.length == 0) {
        return (
            <p>No notes to show.</p>
        )
    }
    const { folder, format } = getModifiedFolderAndFormat(plugin.settings);
    filteredNotes.sort(function (fileA, fileB) {
        const momentA = getMoment(fileA, folder, format);
        const momentB = getMoment(fileB, folder, format);
        return momentB.diff(momentA);
    });
    let array = [];
    let i = 0;
    let ii = 0;
    let previousMoment = getMoment(filteredNotes[i], folder, format);

    let subNotes: TFile[] = [];

    for (let note of filteredNotes) {
        if (!note) continue;
        const thisMoment = getMoment(note, folder, format);
        if (!array[i] && !isSameDay(thisMoment, previousMoment)) {
            array[i] = {
                notes: subNotes,
                moment: previousMoment,
                id: i
            }
            subNotes = [];
            i++;
            previousMoment = thisMoment;
            ii = 0;
        }
        subNotes[ii] = note;
        ii++;
    }
    array[i] = {
        notes: subNotes,
        moment: previousMoment,
        id: i
    }



    // printToConsole(logLevel.log, `got here`);

    /* let now = moment();
    let unit = plugin.settings.reviewDelayUnit; */

    return (
        <div className='note-preview-container' >
            {array.map(({ notes, moment, id }) => (
                <TimeSpan key={id} notes={notes} thisMoment={moment} referenceMoment={referenceMoment} view={view} plugin={plugin} app={app} noteDateFormat={noteDateFormat} />
            ))}
        </div>
    );
}
