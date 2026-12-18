# Extract names, skills, and degrees from résumés

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Fine-tune DistilBERT to label entities and recover their exact text from a résumé.

## Setup

Use Transformers 4.x with compatible `tf-keras`. Find the files in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Named Entity Recognition/`.

- Read documents and entity annotations from the JSON Lines file `ner.json`. Keep every token of a document in the same split.
- Use `DistilBertTokenizerFast` with `tokenizer/` and `TFDistilBertForTokenClassification` with the weights in `model/`. Start with one training batch to check the labels before running a full pass.

![Source sentence and its tokens with the entity New Delhi highlighted in both](../figures/span-alignment.png)

## Tasks

1. **Clean the annotations.** Read each document's `content` and its annotated `points`. Convert the inclusive source endpoints to spans with an exclusive end. Choose how to handle overlaps and verify one annotated phrase by slicing the original text.
2. **Align labels to tokens.** Assign a tag or ignored marker to each token. Check one word that becomes multiple tokens, an entity cut by truncation, and a padding position.
3. **Train and extract.** Fine-tune with a classification head for your tag IDs. On held-out documents, count a span as correct only when its label and both boundaries match, then report entity F1. Run the reader on a short fictional résumé and compare the extracted text with your own annotations.

## Done when

- A fresh résumé returns labeled text spans with character offsets you can check against the source.
