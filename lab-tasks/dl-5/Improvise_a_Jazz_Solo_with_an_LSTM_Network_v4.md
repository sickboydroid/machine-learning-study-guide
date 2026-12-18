# Generate a jazz solo with an LSTM

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a model on a recorded guitar part and turn its generated notes into a playable MIDI file.

## Setup

Use Keras and music21. The source is `data/original_metheny.mid` in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 1 - Recurrent Neural Networks/labs/W1A3/`. The Guitar part has zero-based index 5. Use the MIDI file directly.

![Piano-roll view of note pitches, durations, and a rest](../figures/jazz-note-events.png)

## Tasks

1. **Prepare the melody.** Define tokens for pitch, duration, and rest. If notes overlap in the guitar track, choose and record how you represent them. Hold out the final stretch of the recording before making 30-event windows. Decode one window and its targets to verify that they are one event apart.
2. **Train the LSTM.** Use a 64-unit LSTM and a prediction layer with weights shared across the time steps. Give the training model separate initial hidden and cell states. Record the fraction of held-out events for which the correct token has the highest score.
3. **Play a new sequence.** Start from a known event and use the same trained weights to generate 50 events. Each generated choice becomes the next input. Export the result to MIDI and listen for a repeated phrase or rhythm.

## Done when

- You have a playable MIDI file from a 50-event generation and a held-out next-event score.
