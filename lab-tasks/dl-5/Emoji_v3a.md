# Predict an emoji from a short message

Compare an average-word model and an LSTM to see how word order changes emoji predictions.

## Setup

Use NumPy and Keras. In `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 2 - Natural Language Processing & Word Embeddings/labs/W2A2/data/`, use `train_emoji.csv`, `tesss.csv` for test, and `glove.6B.50d.txt`. The first two CSV fields contain the message and label. The labels are 0 for heart, 1 for baseball, 2 for smile, 3 for disappointment, and 4 for food.

## Tasks

1. **Train an average-word baseline.** Encode each message as its mean GloVe vector and train a five-class softmax classifier in NumPy. Check what happens when a message contains only unknown words.
2. **Train a sequence model.** Convert messages to padded token IDs. Build a frozen GloVe embedding layer and train a two-layer LSTM classifier with dropout. Check that one batch returns five class probabilities for each message.
3. **Compare the models.** Evaluate both models on the same test split and inspect their confusion matrices. Then try a pair of messages that use the same words in a different order and examine the predicted probabilities.

## Done when

- Both models predict emojis on unseen messages and you can explain the result of your word-order test.
