# Audit what word embeddings represent

Build a small word-vector explorer. Measure whether its analogies and associations hold up under closer inspection, then make and evaluate targeted edits.

## Setup

- Load the 50-dimensional GloVe vectors in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 2 - Natural Language Processing & Word Embeddings/labs/W2A1/data/glove.6B.50d.txt`. Use NumPy.
- Create a tiny, hand-built 3D vocabulary to test the geometry independently of GloVe. Include collinear, perpendicular, and opposite vectors and an exact analogy with two plausible distractors.

## Tasks

### Measure meaning with geometry

- [ ] Compare how a one-hot vocabulary and a dense vocabulary represent two related words and two unrelated words. Show their dimensions and the pairwise similarities each representation provides.
- [ ] Implement cosine similarity for same-dimensional vectors. Define and test your behavior for zero vectors, self-comparisons, orthogonal vectors, opposite vectors, and positive rescaling of an input.
- [ ] Write a ranked nearest-neighbor query and report neighbors for words from three different domains. Pick a word with multiple senses and use the results to characterize what those vectors capture.

### Complete analogies

- [ ] Implement a function that takes three words and ranks fourth-word candidates by how closely the two relationships match direction. Keep the three query words out of the results. Define behavior for missing tokens and tied scores.
- [ ] Verify the exact analogy with your fixture. Try inflection, country and capital, and a semantic relation with GloVe. Show the top five answers, and analyze one failure by inspecting the leading alternatives.

### Edit and audit associations

- [ ] Define a unit-length gender direction using a gendered word pair. Measure projection along that direction for gendered terms and neutral occupations. Repeat with a different defining pair and compare the rankings.
- [ ] Neutralize at least three occupation words along the original direction. Verify that each edited vector has near-zero projection and preserves the part orthogonal to that direction.
- [ ] Equalize the normalized vectors for a gender-specific pair such as `actor` and `actress`. The returned vectors should be unit length, share the same orthogonal component, and have equally large, opposite projections along the gender direction. Preserve the semantic ordering of the original pair along that direction.
- [ ] Recheck the edits against your second direction and compare nearest neighbors before and after. State the limits of what this test can establish about the embedding.

## Done when

- [ ] Your ranking and vector geometry work on the fixture and the real vocabulary.
- [ ] You have an analogy failure analysis and numerical checks for both neutralization and pair equalization.
