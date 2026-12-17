# Detect a wake word and make it chime

Create realistic ten-second audio examples, train a time-localized detector for “activate,” and test whether it chimes once and at the right time.

## Setup

- Work with assets in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 3 - Sequence Models & Attention Mechanism/labs/W3A2/`. The clips in `raw_data/activates/`, `raw_data/negatives/`, and `raw_data/backgrounds/` are synthesis inputs. Keep `raw_data/dev/1.wav` and `raw_data/dev/2.wav` for final listening tests.
- For a larger training run, use `XY_train/X.npy` and `XY_train/Y.npy`. Use `XY_dev/X_dev.npy` and `XY_dev/Y_dev.npy` for validation. The local `audio_examples/chime.wav` is the notification sound.
- Use Python audio tools and Keras. Match the course fixture shapes at 44.1 kHz with ten-second clips, 200-sample spectrogram windows, a hop of 80 samples, and a one-sided spectrum. When using the saved arrays for training, you may use the signal preprocessing in `td_utils.py` for matching feature scaling on fresh WAV files. The reference audio is `audio_examples/example_train.wav`. The classifier takes 5,511 frames with 101 frequency bins and emits 1,375 probabilities per recording.

## Tasks

### Synthesize and label examples

- [ ] Listen to a wake word, a negative, and a background recording. Plot a waveform and time-frequency view of a ten-second example. Label the time axis in seconds and locate one audible event on both plots.
- [ ] Implement overlap detection for integer millisecond intervals with both endpoints included. Test disjoint, touching, nested, and identical intervals. Implement randomized insertion that reports the chosen interval, avoids existing inserts, and handles a completely full timeline explicitly.
- [ ] Create a marker for each successfully inserted wake word. A label is positive for the first 50 output steps strictly after the clip's end, bounded by the recording. Verify this on a manually timestamped example and a word that ends close to the final frame.
- [ ] Generate ten-second mixtures with zero through four positives and zero through two negatives on quieter background tracks. Normalize levels consistently, then produce the waveform, spectrogram, labels, and event log. Include a negative-only example and a multi-trigger example. Check every positive label against the event log.

### Fit a wake-word detector

- [ ] Build a time-series classifier using a 196-channel temporal convolution with kernel length 15 and stride 4, two 128-unit unidirectional GRUs that return per-step states, and a per-time-step sigmoid head. Include batch normalization and dropout. Verify the output shape before fitting.
- [ ] Train with a binary classification objective. During one controlled fine-tuning comparison, keep the batch normalization layers frozen in one run and allow them to update in the other. Record the original and fine-tuned validation metrics. Include precision and recall, since most frames are negative.
- [ ] For your synthesized fixtures, measure event detection as well as frame classification. Report missed wakes, false alarms, and notification latency under at least two decision thresholds.

### Add the audio response

- [ ] Build a function that accepts a WAV file and returns a probability timeline and an audio copy with chimes. Require a configurable run of consecutive above-threshold frames and enforce a cooldown. Use artificial timelines to verify isolated spikes, sustained highs, and two separated triggers.
- [ ] Apply the pipeline to both dev recordings and one fresh recording you make. Include background or a similar-sounding word in the fresh recording. Record each trigger timestamp and listen for false, late, or duplicate chimes.

## Done when

- [ ] You have labeled mixture audio and plots, a detector with measured validation results, and chime audio with an event log.
- [ ] Your insertion and chime tests cover the start and end of the timeline, off-by-one labeling, and repeated activations.
