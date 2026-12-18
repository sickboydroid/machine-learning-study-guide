# Answer a question by highlighting text

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train TensorFlow and PyTorch models to answer a question by selecting a phrase from a short story.

## Setup

Use Transformers 4.x, TensorFlow with compatible `tf-keras`, and PyTorch. Use these local assets under `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Question Answering/`.

- `data/` contains the saved bAbI train and test splits.
- `tokenizer/` contains the files for `DistilBertTokenizerFast`.
- `model/tensorflow/` and `model/pytorch/` contain the QA checkpoints. For a CPU run, start with the same fixed subset of 128 training stories and 64 test stories in both frameworks.

![Source sentence and matching token span with New Delhi highlighted as an extractable answer](../figures/span-alignment.png)

## Tasks

1. **Prepare answer spans.** Separate each story's context, question, and answer. Match the answer to its first and last tokens in the context. Decode a span back to the original text and verify a case with a split word or repeated answer string.
2. **Train both models.** Fine-tune `TFDistilBertForQuestionAnswering` with a gradient-tape loop and `DistilBertForQuestionAnswering` with a PyTorch training loop or trainer. Track both boundary losses. Report the fraction of test answers where the extracted text exactly matches the reference.
3. **Ask a new question.** Write a short story and a question with a multiword answer. Check that both predictions point to valid start and end positions in the story, then compare the extracted text with your answer.

## Done when

- Both models return valid source spans and you have comparable exact-match results.
