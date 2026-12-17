# Explain a tree's first decision

Use ten labeled animal observations to calculate and visualize the tradeoff behind three possible decision-tree splits.

## Setup

Work with zero-based row indices. Use these binary indicators and labels, where 1 in the final column means cat.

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

### Measure uncertainty

- [ ] Implement binary entropy in bits from a class proportion. Evaluate it at both endpoints and midway, then plot it across the full interval. Explain how class balance relates to the curve.
- [ ] Write a function that divides selected row indices into two groups from one feature, with indicator 1 going left. For each root split, list the child indices, sample counts, positive-class fractions, and entropies.
- [ ] Compute the sample-weighted child entropy and resulting information gain for each feature. Show one calculation by hand and compare against your code.

### Follow the consequences

- [ ] Draw the root and both children for the highest-gain feature. Repeat the split analysis on each mixed child and extend the diagram by one level where there is positive gain.
- [ ] Flip the label of one row of your choice and recompute the root gains. Report whether the chosen split changes and why.
- [ ] Document what stops growth at pure nodes, at a depth limit, and when all available splits have insufficient gain.

## Done when

- [ ] Each split accounts for all the parent rows exactly once and your diagram has class counts and gain annotations.
- [ ] You can trace the selected root to a numerical comparison of the three candidates and explain its response to the changed label.
