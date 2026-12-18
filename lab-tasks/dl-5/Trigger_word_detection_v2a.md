# Detect a wake word and play a chime

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a model to recognize when someone says “activate” in a recording and play a chime immediately after.

## Setup

Use Keras and Python audio tools. Find the assets below in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 3 - Sequence Models & Attention Mechanism/labs/W3A2/`.

- `raw_data/activates/`, `raw_data/negatives/`, and `raw_data/backgrounds/` contain source audio. Keep `raw_data/dev/` for listening tests. The chime is `audio_examples/chime.wav`.
- Use `XY_train/X.npy` and `XY_train/Y.npy` for training and `XY_dev/X_dev.npy` and `XY_dev/Y_dev.npy` for validation. Use the saved data's `td_utils.py` spectrogram preprocessing for fresh ten-second WAV files.

![Ten-second audio timeline marking 50 positive output frames immediately after the wake word](../figures/wake-word-label-window.png)

## Tasks

1. **Make a labeled clip.** Put a wake word and a different word on a ten-second background without overlaps. Make the target labels match the diagram on a grid of 1,375 steps. Test a wake word near the end of the clip, where its positive interval must stop at the recording boundary.
2. **Train the detector.** Use a temporal convolution with 196 filters, a width of 15, and a stride of 4. Add batch normalization, dropout, two 128-unit GRUs that return sequences, and one sigmoid score per time step. Verify the mapping from 5,511 input frames of 101 bins to 1,375 scores using a small batch before fitting. Report validation precision and recall at your chosen threshold.
3. **Make it chime.** Trigger a chime only after a sustained run of high scores and give it a cooldown. Export a test recording with the chime included and log each played timestamp so you can check for missed or duplicate triggers.

## Done when

- You have a labeled mixture plot, validation metrics at one threshold, and a test WAV with its chime timestamps.
