# Classify short messages with and without word order

Assign an emoji to each message with a NumPy baseline and a recurrent model. Use controlled sentence pairs to see what each architecture actually reads.

## Setup

- From `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 2 - Natural Language Processing & Word Embeddings/labs/W2A2/data/`, use `train_emoji.csv`, `tesss.csv` as the held-out set, and `glove.6B.50d.txt`. CSV columns 1 and 2 hold the message and class ID. The IDs are 0 for heart, 1 for baseball, 2 for smile, 3 for disappointment, and 4 for food.
- Keep the provided test split untouched during development. Use NumPy for the first model and Keras for the second.

## Tasks

### Averaged embeddings

- [ ] Implement a message encoder returning the average of known word vectors. Specify tokenization, treatment of unknowns, and the output for messages with no known words. Verify these cases and the effect of changing token order.
- [ ] Implement and train a five-way softmax classifier with categorical cross-entropy and your own parameter updates. Return class probabilities and output predictions as emoji labels.
- [ ] Compare the baseline to a majority-class predictor. Report train and test accuracy, per-class counts, and an annotated confusion matrix. Identify two kinds of errors by reading representative messages.

### Sequence model

- [ ] Map messages to a fixed-length array of integer token IDs. Reserve padding and unknown IDs, choose and document a truncation length, and test short, overlength, and unknown-only inputs.
- [ ] Build a frozen embedding layer from GloVe and verify row-to-token alignment and padding behavior. Train a Keras classifier with two 128-unit LSTM layers, dropout of 0.5, and a five-way categorical head. Confirm the batch input and output shapes before training.
- [ ] Compare both models on the same test set. Add a challenge set with two pairs that reorder identical words, two negation pairs, and one message with an unseen word. Record predicted probabilities and judge whether each change is justified by the meaning.

## Done when

- [ ] Both models predict valid emoji classes for unseen sentences, including your out-of-vocabulary cases.
- [ ] Your evaluation compares test performance and controlled failures, with evidence for when word order helped or failed to help.
