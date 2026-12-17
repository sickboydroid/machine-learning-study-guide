# Extract and verify résumé entities with DistilBERT

Turn raw annotated text into token labels, fine-tune an entity recognizer, then audit how well it recovers exact spans from unfamiliar formatting.

## Setup

- Find `ner.json`, `tokenizer/`, and `model/` in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Named Entity Recognition/`. Each JSON line contains `content` and annotations with `label` and character `points`.
- Use `DistilBertTokenizerFast` with the local tokenizer directory and `TFDistilBertForTokenClassification` with the local model directory. Use Transformers 4.x and compatible `tf-keras` for this TensorFlow checkpoint. Split by whole document before tuning and use a fixed seed.

## Tasks

### Validate and normalize the spans

- [ ] Inspect schema, label frequencies, annotation lengths, and how the character indices refer to raw text. Convert to explicit half-open spans. Trim surrounding whitespace, define how duplicate and overlapping annotations are resolved, and report discarded annotations by reason.
- [ ] Prepare word-level tags that distinguish entity boundaries and outside text. Test the transformation on one multiword entity, one adjacent-entity example, and one line break inside a span. Check each resulting span by slicing the original text.

### Align tags to subword tokens

- [ ] Tokenize and batch the documents with consistent padding and truncation. Write a function returning token IDs, attention masks, and one training label or an ignored marker per token. Define how you handle a split word, special tokens, padding, and a truncated entity.
- [ ] Inspect the alignment for five documents and run independent assertions for the split-word, padded, and truncated cases. Build a decoding function that returns entity type and character interval in the original text.

### Train and audit predictions

- [ ] Fine-tune DistilBERT with a token classification head initialized for your own tag IDs. Ignore padding and special tokens in training and evaluation. Record training loss, evaluation token accuracy, and strict entity-span precision, recall, and F1. Compare to predicting the outside tag everywhere.
- [ ] Try a controlled training or preprocessing change and compare the strict span metrics. Create two short fictional résumés with the same content but different layout, including an employer, a multiword degree, and a rare skill. Use them to test inputs outside the supplied checkpoint's possible training data. Annotate one boundary error and one label error from your evaluation.

## Done when

- [ ] A fresh text input returns a readable list of exact substrings with entity types and source offsets.
- [ ] You can verify annotation conversion, subword alignment, and mask behavior without training, and you have an error audit from the held-out and fictional examples.
