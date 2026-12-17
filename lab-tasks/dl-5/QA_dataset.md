# Build extractive question answering in TensorFlow and PyTorch

Train two DistilBERT readers to highlight answers in short stories. Trace one prediction from raw characters through token offsets and back to the original text.

## Setup

- Use `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Question Answering/`. Load the bAbI dataset saved in `data/`, the matching `DistilBertTokenizerFast` from `tokenizer/`, and the checkpoints in `model/tensorflow/` and `model/pytorch/`.
- Use the provided test split for final evaluation and derive a fixed validation set from training. Use a common subset and token budget for the two implementations so that a short run can be compared on a CPU.
- Use the direct model classes `TFDistilBertForQuestionAnswering` and `DistilBertForQuestionAnswering`. The TensorFlow class uses the course environment's Transformers 4.x and compatible `tf-keras`.

## Tasks

### Make a span dataset

- [ ] Inspect the nested `story` schema. Recover the context, question, answer, and supporting-fact ID for each record. Record whether all examples have the same number of facts and justify any filtering.
- [ ] Convert the supporting fact and answer text into a half-open character interval in the complete context. Establish behavior for repeated answers and examples with a missing answer. Test with a question whose answer string also occurs in a distractor sentence.
- [ ] Tokenize each context–question pair and align the character interval to its inclusive start and end tokens. Keep offsets that recover the original substring. Separately test a split word, a term occurring in the question, padding, and truncation through the correct answer.

### Train both readers

- [ ] Build a TensorFlow input pipeline and custom gradient-tape training loop for a DistilBERT QA model. Track start-index and end-index losses independently. Verify a batch update and run a short fine-tune.
- [ ] Train the matching PyTorch model with the same split, tokenization, and span labels. Use a trainer or your own loop. Report separate macro F1 for start and end positions and answer-level exact match and token-overlap F1 for both models.
- [ ] Compare the models before and after tuning. Hold the evaluation examples constant so you can identify changes due to training instead of the sample.

### Ask new questions

- [ ] Implement span selection that returns only valid ranges from the context, then recover exact source text. Record start and end indices, extraction, and the reference answer for each inspected prediction.
- [ ] Construct at least three new challenge stories to evaluate on examples outside the supplied checkpoints' possible training data. Include a multi-token answer, a distractor with a repeated word, and a long context with the evidence near the truncation boundary. Compare where the frameworks agree and explain one failure using the logits, offsets, or removed evidence.

## Done when

- [ ] Both models train and return source-text spans through the same test set and validity checks.
- [ ] You have alignment tests, comparable metrics, and a worked error analysis that identifies the incorrect token, span, or truncated evidence.
