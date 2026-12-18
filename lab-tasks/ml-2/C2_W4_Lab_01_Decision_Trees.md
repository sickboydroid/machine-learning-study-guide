# Explain a decision tree's first split

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Use ten animal observations to find which feature makes the most informative first split.

## Setup

Use NumPy and Matplotlib. Indicator value 1 means the feature is present. A label of 1 means cat.

| Row | Pointy ears | Round face | Whiskers | Cat |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 0 |
| 3 | 1 | 0 | 1 | 0 |
| 4 | 1 | 1 | 1 | 1 |
| 5 | 1 | 1 | 0 | 1 |
| 6 | 0 | 0 | 0 | 0 |
| 7 | 1 | 1 | 0 | 1 |
| 8 | 0 | 1 | 0 | 0 |
| 9 | 0 | 1 | 0 | 0 |

## Tasks

1. **Plot uncertainty.** Implement binary entropy in bits and plot it from a positive-class share of zero through one.
2. **Compare the possible splits.** Give each feature one trial at the root. Put rows with value 1 in the left child and value 0 in the right child. Make a table of counts, weighted child entropy, and information gain for the three trials.
3. **Draw the tree.** Use the feature with the highest gain at the root. Draw one more level where a useful split exists and mark why each remaining branch stops.

## Done when

- Every parent row appears in exactly one child, and each split in your diagram is backed by its measured gain.
