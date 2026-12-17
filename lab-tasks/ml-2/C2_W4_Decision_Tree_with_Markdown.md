# Implement a decision tree from first principles

Build and test a depth-limited binary classifier that can trace every decision back to its training rows.

## Setup

Use NumPy in a new script or notebook. The observations are a toy mushroom dataset. Each row has three binary indicators and a binary class label.

| Row | Brown cap | Tapering stalk | Solitary | Edible |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 2 | 1 | 0 | 0 | 0 |
| 3 | 1 | 0 | 0 | 0 |
| 4 | 1 | 1 | 1 | 1 |
| 5 | 0 | 1 | 1 | 0 |
| 6 | 0 | 0 | 0 | 0 |
| 7 | 1 | 0 | 1 | 1 |
| 8 | 0 | 1 | 0 | 1 |
| 9 | 1 | 0 | 0 | 0 |

## Tasks

### Build the split operations

- [ ] Implement binary entropy in bits from a label vector. Specify how you handle an empty vector and test pure, balanced, and imbalanced inputs.
- [ ] Implement a split operation that takes the feature matrix, a subset of row indices, and a feature index. It must return the original indices assigned to each child, with feature value 1 going left.
- [ ] Implement information gain from the parent labels and the child partition. Test it on a perfect split, a constant feature, and a split with no change in class proportions. Build a selector that returns the feature with the highest positive gain or a sentinel if no such split exists. Declare a tie rule.

### Grow and exercise the classifier

- [ ] Recursively train a depth-limited tree on the dataset. Record the chosen feature and class counts at each internal node, and a class prediction at each leaf. Define when to stop, including purity, depth, and lack of a useful split.
- [ ] Draw the depth-two tree and walk at least two examples through their paths by hand. Implement prediction and confirm your hand traces.
- [ ] Compare trees of depths 0, 1, and 2 and report their predictions and error counts. Test a noncontiguous node subset, a no-gain fixture, and a hypothetical observation for every feature combination.

## Done when

- [ ] Your implementation passes the independent tests and every training row lands in exactly one leaf.
- [ ] You can explain a prediction from its path through the learned tree and justify each split from recorded gains.
