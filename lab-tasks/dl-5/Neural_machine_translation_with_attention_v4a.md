# Translate human-written dates with attention

Build a character-level translator that turns dates in several English display formats into ISO calendar dates. Inspect which parts of the input it uses for each output position.

## Setup

- Use Keras and a seeded generator to create 10,000 date/text pairs from valid calendar dates between 1970 and 2025. Render each in several formats such as `14 April 2008`, `April 14, 2008`, `Mon 14 Apr 2008`, and `14.04.2008`. The corresponding target is `2008-04-14`.
- Reserve held-out exact dates before generating variants. Keep a second evaluation set with one format absent from training. Work at the character level with source windows of length 30 and target sequences of length 10.

## Tasks

### Define and test attention

- [ ] Create reversible source and target vocabularies. Give source padding and unseen characters defined IDs. Produce input and target batches and verify the alignment by decoding examples from every training format.
- [ ] Implement one step of learned additive attention that takes all encoder states and the previous decoder hidden state. Return one context vector per example and the weights indexed by source position. Test that weights sum to one over positions for each example, that unrelated batch examples do not affect each other, and that ignored padding has zero weight if masked.

### Assemble and train a translator

- [ ] Use a bidirectional LSTM encoder with 32 units per direction and a 64-unit LSTM decoder. Accept both decoder initial states explicitly. Produce 10 character distributions from a decoder that consults source attention at every position and is independent of its previous predicted character.
- [ ] Train with a categorical objective and compare against predicting the most frequent training character at each target position. Report per-character accuracy, whole-date exact match, and the proportion of outputs that are real calendar dates, separately for each input format.
- [ ] Report the model's predictions on a leap-day case, a single-digit day case, a full month name, and unseen punctuation. Include actual targets and characterize failures by output position.

### Inspect the attention map

- [ ] Plot the source positions against output positions for a clear success and a convincing error. Write down which positions receive highest weight when the model emits the month and day. Test what changes when you alter just one date field or padding length under otherwise identical conditions.

## Done when

- [ ] An independent inference function returns a ten-character prediction for a new date string.
- [ ] You have numerical attention tests, results by format, and heatmaps for both a success and a failure.
