# Detect a wake word and play a chime

Train a model to recognize when someone says “activate” in a recording and play a chime immediately after.

## Setup

Use Keras and Python audio tools. Find the assets below in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 3 - Sequence Models & Attention Mechanism/labs/W3A2/`.

- `raw_data/` contains example speech, background, and test WAVs. The chime is `audio_examples/chime.wav`.
- For training and validation use the `X.npy` and `Y.npy` files in `XY_train/` and the `X_dev.npy` and `Y_dev.npy` files in `XY_dev/`. Use the spectrogram preprocessing in `td_utils.py` for matching inputs on fresh ten-second audio.

![Audio timeline marking the wake word and the short target interval after it](../figures/wake-word-label-window.png)

## Tasks

1. **Make a labeled clip.** Place positive and negative words on a ten-second background without overlapping clips. Mark the first 50 output frames after each wake word, stopping at the recording's end. Plot the labels against time and check them against the known insertion times.
2. **Train the detector.** Build a temporal convolution followed by two sequence GRUs and a sigmoid prediction at each time step. Include batch normalization and dropout. Check the model maps 5,511 frames with 101 frequency bins to 1,375 scores and report validation precision and recall.
3. **Make it chime.** Detect sustained positive scores and prevent repeated chimes for the same event. Run the detector on a WAV from `raw_data/dev/` and listen for missed or duplicate chimes.

## Done when

- Your waveform and labels agree, and the detector produces a chime WAV you can check by listening.
