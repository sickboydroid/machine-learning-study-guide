# Answer a question by highlighting text

Train TensorFlow and PyTorch models to answer a question by selecting a phrase from a short story.

## Setup

Use Transformers 4.x, TensorFlow with compatible `tf-keras`, and PyTorch. In `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Question Answering/`, load the bAbI dataset from `data/`, `DistilBertTokenizerFast` from `tokenizer/`, and the QA checkpoints from `model/tensorflow/` and `model/pytorch/`. Use the same train and test examples for both runs.

![Source sentence and matching token span with New Delhi highlighted as an extractable answer](../figures/span-alignment.png)

## Tasks

1. **Prepare answer spans.** Turn each story into a context, question, and labeled answer span. Align the character span with the first and last answer tokens. Verify one example with a split word or a repeated answer string.
2. **Train both models.** Fine-tune `TFDistilBertForQuestionAnswering` with a gradient-tape loop and `DistilBertForQuestionAnswering` with a PyTorch training loop or trainer. Track the start and end losses separately, then report exact answer match on the same test set.
3. **Ask a new question.** Write a short story and a question whose answer spans multiple words. Compare the two model predictions and check that each returned answer is an exact substring of the story.

## Done when

- Both models return valid source spans and you have comparable exact-match results.
