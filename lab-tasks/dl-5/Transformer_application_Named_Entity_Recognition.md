# Extract names, skills, and degrees from résumés

Fine-tune DistilBERT to label entities and recover their exact text from a résumé.

## Setup

Use Transformers 4.x with compatible `tf-keras`. Find `ner.json`, the `DistilBertTokenizerFast` assets in `tokenizer/`, and the `TFDistilBertForTokenClassification` checkpoint in `model/` under `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Named Entity Recognition/`. Split by whole document.

![Source sentence and its tokens with the entity New Delhi highlighted in both](../figures/span-alignment.png)

## Tasks

1. **Clean the annotations.** Read the JSON lines and convert their annotations to labeled character spans. Decide what to do with overlaps and verify a sample by slicing the original text.
2. **Align labels to tokens.** Prepare one label or ignored marker for every model input token. Check a word split into subwords, an entity cut by truncation, and a padded example.
3. **Train and extract.** Fine-tune with a head for your tag IDs and measure exact entity-span F1. Run the model on a short fictional résumé and compare the extracted text with your own annotations.

## Done when

- A fresh résumé returns labeled text spans with character offsets you can check against the source.
