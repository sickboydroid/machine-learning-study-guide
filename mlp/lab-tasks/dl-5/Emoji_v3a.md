# Predict an emoji from a short message

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Compare an average-word model and an LSTM to see how word order changes emoji predictions.

## Setup

Use NumPy and Keras. Find the files in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 2 - Natural Language Processing & Word Embeddings/labs/W2A2/data/`.

- Train on `train_emoji.csv` and test on `tesss.csv`. The first two CSV fields contain the message and its numeric label. The diagram shows the label names.
- Use the 50-dimensional vectors in `glove.6B.50d.txt`.

![One message enters two models, each producing scores for heart, baseball, smile, disappointment, and food](../figures/emoji-model-outputs.png)

## Tasks

1. **Train the NumPy model.** Give each message its mean GloVe vector and train a softmax classifier using your own parameter updates. Check that your encoder has defined behavior for a message containing only unknown words.
2. **Train the LSTM.** Use padded token IDs, a frozen GloVe embedding layer, and two LSTM layers with dropout. Check that each message returns the output scores in the diagram.
3. **Compare the models.** Use the same test split for both. Identify the most common incorrect label in each confusion matrix. Then reorder the words of one message without adding any and compare its class probabilities before and after.

## Done when

- Both models predict emojis on unseen messages and you can explain the result of your word-order test.
