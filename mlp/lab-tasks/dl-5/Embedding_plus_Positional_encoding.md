# Plot how position changes a word vector

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Compare the same words in different orders to see how adding position changes their representation.

## Setup

Use NumPy, PCA, and a plotting library. The 100-dimensional vectors are in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Transformer Preprocessing/glove/glove.6B.100d.txt`. You only need vectors for the words below.

- `piano violin guitar winter spring summer river ocean lake`
- `lake piano spring river guitar winter violin summer ocean`

## Tasks

1. **Plot position alone.** Generate sinusoidal vectors for 100 positions with 100 features. Plot two grids with position on both axes. Fill one with correlations and the other with Euclidean distances. Compare distances for pairs of positions five steps apart.
2. **Plot the word vectors.** Fit one two-dimensional PCA projection for both GloVe sequences. Label the words and check whether a shared word appears at the same point in both sequences.
3. **Combine word and position.** Add positional and word vectors at word-to-position weights of 1:1, 10:1, and 1:10. Use shared plot axes. In the original 100-dimensional space, measure how far the vector for `piano` moves between the two sequences.

## Done when

- Your plots and one distance measurement show how changing the weights affects the representation.
