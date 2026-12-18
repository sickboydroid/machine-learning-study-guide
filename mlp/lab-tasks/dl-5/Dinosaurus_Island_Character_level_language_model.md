# Train a model to invent dinosaur names

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a character-level model that generates new names one letter at a time.

## Setup

Use NumPy for the dinosaur model and a fixed seed. Find `dinos.txt` and `shakespeare.txt` in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 1 - Recurrent Neural Networks/labs/W1A2/`.

## Tasks

1. **Train on names.** Read one name per line. Give each example a start input and use newline as the final target. Implement a vanilla RNN next-character training update in NumPy with elementwise gradient clipping. Test one update and its clipping limit before training on the full list.
2. **Generate names.** Sample from the character probabilities until the model emits a newline or reaches 50 characters. Generate ten names before and after training with the same seed. Compare the training loss and count the generated names that already occur in the file.
3. **Try continuous text.** Use Keras if you wish. Train a character-level LSTM on short windows from the first 10,000 characters of `shakespeare.txt`. Generate a continuation from a fixed prompt and compare it with your dinosaur names.

## Done when

- A fixed seed reproduces your list of names, each sample stops at a newline or 50 characters, and the text model extends a short prompt.
