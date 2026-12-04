const copy = tracks => tracks.map(track => ({...track, effects:[...(track.effects || [])], ...(track.noteEvents ? {noteEvents:track.noteEvents.map(note => ({...note}))} : {})}));
const fingerprint = track => track ? JSON.stringify([track.active !== false, track.instrument, track.role, track.pattern, track.cardKey, track.effects || [], track.noteEvents || null]) : '';

// The scheduler can prepare a bank before it becomes audible. Presentation
// follows its applied callback, never the scheduler's internal queue boolean.
export class ArrangementPresentation {
  constructor() { this.revision=0; this.tracks=[]; this.audibleTracks=[]; this.segment=1; this.audibleSegment=1; this.waiting=false; }
  request(tracks, segment, {waiting=false}={}) {
    this.revision++; this.tracks=copy(tracks); this.segment=segment; this.waiting=waiting;
    return this.revision;
  }
  get pendingRows() {
    return this.tracks.map((track,row) => this.segment !== this.audibleSegment || fingerprint(track) !== fingerprint(this.audibleTracks[row]) ? row : -1).filter(row=>row>=0);
  }
  get pending() { return this.waiting && this.pendingRows.length>0; }
  apply(revision, tracks, segment) {
    const changedRows=tracks.map((track,row)=>segment!==this.audibleSegment || fingerprint(track)!==fingerprint(this.audibleTracks[row]) ? row : -1).filter(row=>row>=0);
    this.audibleTracks=copy(tracks); this.audibleSegment=segment;
    const current=revision===this.revision;
    if(current)this.waiting=false;
    return {current,changedRows};
  }
}
