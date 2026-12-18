# Build a decision tree from scratch

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a depth-limited tree and trace its decisions back to the observations in each node.

## Setup

Use NumPy and this toy dataset.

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

1. **Build the split operations.** Write functions for binary entropy, splitting a node's row indices by one feature, and measuring information gain. A split returns the original row indices for the two children. Check all three functions with a pure node, a constant feature, and a useful split.
2. **Grow the tree.** Select the highest-gain feature in each node. Define what happens at a tie and how a leaf predicts its class. Stop at a pure node, a depth limit, or a node with no positive gain. Train a depth-two tree and draw it with counts at each node.
3. **Use the tree.** Implement prediction and check it by walking two examples through the drawing. Compare results at maximum depths 0, 1, and 2.

## Done when

- Your implementation's split tests pass and every training example reaches exactly one leaf.
