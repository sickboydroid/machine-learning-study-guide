# Translate written dates into a standard format

Train a character-level model to turn a date such as `14 Apr 2008` into `2008-04-14`.

## Setup

Use Keras. Generate 10,000 date-format pairs with a fixed seed from valid dates between 1970 and 2025. Include month names, weekday names, and a numeric format. Split by calendar date so that variant spellings of a test date stay out of training. Use 30 source positions and 10 output positions.

![Blank attention grid with written date characters across the top and output date characters down the side](../figures/date-attention-grid.png)

## Tasks

1. **Prepare the data.** Build character vocabularies for the source and target. Batch the sequences and decode one example to verify that the input and target describe the same date.
2. **Build the translator.** Use a bidirectional LSTM encoder, learned additive attention, and an LSTM decoder with explicit initial states. Train it to produce all ten characters, with one source attention distribution per output position. Verify that each distribution sums to one.
3. **Test a new date.** Measure the fraction of test dates translated exactly. Fill an attention grid like the one above for a test date. Darker cells should show where the model paid more attention. Which input characters matter most when it predicts the month?

## Done when

- The model accepts a new written date and returns a ten-character prediction, and you can plot its attention.
