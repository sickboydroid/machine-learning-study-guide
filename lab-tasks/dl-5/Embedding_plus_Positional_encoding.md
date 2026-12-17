# See how word meaning and position compete

Use the same vocabulary in two different orders. Visualize the difference between word identity, position, and a combined representation, then measure what survives each change of scale.

## Setup

- Read the 100-dimensional vectors in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Transformer Preprocessing/glove/glove.6B.100d.txt`. Use NumPy, a PCA implementation, and a plotting library.
- Start with `piano violin guitar winter spring summer river ocean lake` and `lake piano spring river guitar winter violin summer ocean`. Add a shorter variant with one repeated token. Reserve padding and define what your pipeline does with an unknown word.

## Tasks

### Visualize absolute and relative position

- [ ] Build a sinusoidal positional encoder for 100 positions and 100 features. Plot its values as a heatmap and compare the variation of selected channels across positions.
- [ ] Measure vector norms and compare positions using both Pearson correlation and Euclidean distance. Plot the two square matrices with matching axes and check their diagonals and symmetries.
- [ ] For gaps of 1, 5, and 25, measure distances at every valid starting position. Report the observed variation at fixed gap and whether distance grows monotonically as the gap changes.

### Separate meaning from order

- [ ] Tokenize, pad, and embed your two permutations with a frozen 100-dimensional lookup. Confirm that each shared token's vector matches across sentences before any position information is applied. Check the output shape and visualize sequence positions separately from padding.
- [ ] Fit a two-dimensional PCA projection on the unpadded token vectors. Plot both sequences with point labels and traversal order, using the same axes, and identify groups that remain close across the two permutations.

### Combine and compare

- [ ] Create additive combined embeddings at semantic-to-position weights 1:1, 10:1, and 1:10. Compare both permutations at each ratio on a shared projection. Report the projection's explained variance.
- [ ] Quantify the effect in the original 100-dimensional space. Compare same-word distances across positions, distances for consecutive different words, and nearest-neighbor changes as you vary the ratio. Include the repeated-token example in that comparison and explain any mismatch between the plot and the distances.

## Done when

- [ ] You have position, correlation, and distance plots plus paired semantic-only and combined embedding views.
- [ ] You can justify with measurements a weight setting where position is visible while related words stay near each other more often than in your position-heavy run.
