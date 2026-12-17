# Train a model to invent dinosaur names

Train a character-level model that generates new names one letter at a time.

## Setup

Use NumPy and a fixed seed. Find `dinos.txt` and `shakespeare.txt` in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 1 - Recurrent Neural Networks/labs/W1A2/`.

## Tasks

1. **Train on names.** Build a character vocabulary with a newline marking the end of a name. Train a vanilla RNN to predict the next character and implement a single training update with elementwise gradient clipping. Log the loss and verify the clipping limit on a small test.
2. **Generate names.** Sample from the character probabilities until the model emits a newline or reaches a length limit. Generate names before and after training with the same seed and check how many trained outputs are exact copies of the input names.
3. **Try continuous text.** Train a character-level LSTM on windows from `shakespeare.txt`. Generate a continuation from a fixed prompt and identify one difference from the dinosaur names.

## Done when

- The model produces a repeatable list of names and you can show a generated text continuation.
