# Plot how position changes a word vector

Compare the same words in different orders to see how adding position changes their representation.

## Setup

Use NumPy, PCA, and a plotting library. The 100-dimensional vectors are in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 4 - Transformer Network/bonus/Transformer Preprocessing/glove/glove.6B.100d.txt`. Compare `piano violin guitar winter spring summer river ocean lake` with `lake piano spring river guitar winter violin summer ocean`.

## Tasks

1. **Plot position alone.** Generate sinusoidal encodings for 100 positions with 100 features. Plot pairwise correlation and Euclidean distance, and compare distances for pairs separated by the same gap.
2. **Plot the word vectors.** Embed both word sequences with GloVe and plot them with a shared two-dimensional PCA projection. Label the words and check whether a shared word appears at the same point in both sequences.
3. **Combine word and position.** Add positional and word vectors using semantic-to-position weights of 1:1, 10:1, and 1:10. Compare the plots on shared axes and check in the original vector space how far one shared word moves when its position changes.

## Done when

- Your plots and one distance measurement show how changing the weights affects the representation.
