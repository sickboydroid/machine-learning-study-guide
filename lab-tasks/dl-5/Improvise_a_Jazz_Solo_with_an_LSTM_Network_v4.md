# Generate a jazz solo with an LSTM

Train a model on a recorded guitar part and turn its generated notes into a playable MIDI file.

## Setup

Use Keras and music21. The source is `data/original_metheny.mid` in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 1 - Recurrent Neural Networks/labs/W1A3/`. The Guitar part has zero-based index 5. Use the MIDI file directly.

![Piano-roll view of note pitches, durations, and a rest](../figures/jazz-note-events.png)

## Tasks

1. **Prepare the melody.** Define tokens for note pitch, duration, and rests. Build 30-event windows with next-event targets and hold out a separate stretch of the recording. Decode one training window to check that the inputs and targets align.
2. **Train the LSTM.** Use one shared 64-unit LSTM and one shared prediction layer at every time step. Accept explicit initial hidden and cell states. Record next-event accuracy on the held-out windows.
3. **Play a new sequence.** Reuse the trained weights in a generator that predicts and feeds back 50 events. Save the generated notes as MIDI and listen for one phrase or rhythm that repeats.

## Done when

- Your generated sequence plays as MIDI and you have a held-out next-event score.
