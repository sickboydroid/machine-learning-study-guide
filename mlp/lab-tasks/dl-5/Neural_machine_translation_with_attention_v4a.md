# Translate written dates into a standard format

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a character-level model to turn a date such as `14 Apr 2008` into `2008-04-14`.

## Setup

Use Keras and a fixed seed. Generate pairs from valid dates between 1970 and 2025. Begin with a small batch to test the pipeline, then generate up to 10,000 pairs for training and evaluation.

- Include formats like `14 Apr 2008`, `Mon 14 Apr 2008`, and `14.04.2008`. Keep all spellings of a date in the same split.
- Pad each source to 30 characters and use ten output characters in `YYYY-MM-DD` format.

![Blank attention grid with written date characters across the top and output date characters down the side](../figures/date-attention-grid.png)

## Tasks

1. **Prepare the data.** Build source and target character vocabularies and mark source padding separately. Decode one example from each format to verify that the source and target describe the same date.
2. **Build the translator.** Use a bidirectional LSTM encoder, learned additive attention, and an LSTM decoder with explicit initial hidden and cell states. Output ten character distributions. Check that the attention weights over source positions sum to one for each output position before fitting the model.
3. **Test new dates.** Measure the fraction of dates with every character correct. Fill an attention grid like the one above for one test date. Which input characters get the highest weights when the model predicts the month?

## Done when

- The model accepts a new written date and returns a ten-character prediction, and you can plot its attention.
