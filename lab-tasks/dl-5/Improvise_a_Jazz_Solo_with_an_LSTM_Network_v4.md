# Train an LSTM to improvise a jazz solo

Learn the next musical event from an example solo and convert the model's own sequence into something you can listen to.

## Setup

- From `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 1 - Recurrent Neural Networks/labs/W1A3/`, use `data/original_metheny.mid` and optionally listen to `data/30s_seq.wav` and `data/30s_trained_model.wav` for comparison.
- Use a MIDI library and Keras. You may use the local `preprocess.py`, `music_utils.py`, and `grammar.py` for the musical representation. Build the neural models and generation loop yourself. If your MIDI tooling cannot reproduce the course's chord-relative grammar, define reversible tokens for note/rest, pitch, and duration and record that representation.

## Tasks

### Convert a solo into training sequences

- [ ] Parse the recording, identify the melody and accompaniment, and list your event vocabulary. Inspect a decoded training sequence and keep the input and target order aligned for next-event prediction.
- [ ] Prepare 30-step windows with a batch dimension and one target per step. Hold out contiguous time before extracting windows so evaluation examples share no events with training windows. Record the resulting vocabulary and tensor sizes.

### Train the shared recurrent model

- [ ] Build a training model that accepts a complete window plus explicit initial hidden and cell states. Use one shared 64-unit LSTM and one shared categorical output head across all time steps. Verify that the output has one probability per vocabulary event per example at every step.
- [ ] Log categorical loss and next-event accuracy on training and held-out windows. Compare against always predicting the most frequent event. Identify one musical event that the model struggles to predict.

### Generate, decode, and listen

- [ ] Build a separate autoregressive inference interface using the trained parameters. Accept an initial event and the two initial states, and produce a chosen number of events. Return the sampled event IDs and their one-hot forms. Compare the first inference distribution with the training model's first distribution on identical input and states.
- [ ] Generate one 50-event greedy output and one reproducibly sampled output. Render both to MIDI as playable notes with valid durations and add accompaniment where your event representation supports it. Listen twice and annotate one recurring phrase, one rhythmic difference, and one awkward transition.
- [ ] Change only the opening event and repeat generation. Compare how long its effect persists across the two generation modes.

## Done when

- [ ] Training and inference share weights, the first-step consistency check passes, and both generations have the requested length.
- [ ] You have two playable MIDI solos and a short listening comparison grounded in specific passages.
