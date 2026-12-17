# Trace gradients through a computation graph

Do a complete backward pass for a scalar loss, then prove that the resulting gradients describe what happens when you perturb a parameter.

## Setup

Use Python and optionally SymPy. Work with two graphs.

| Graph | Node definitions | Starting values |
| --- | --- | --- |
| Composed scalar | $a=2+3w$, $J=a^2$ | $w=3$ |
| Single neuron | $c=wx$, $a=c+b$, $d=a-y$, $J=d^2/2$ | $x=2$, $w=-2$, $b=8$, $y=1$ |

## Tasks

### Fill in both traces

- [ ] Draw each computation graph with node names and arrows. Evaluate and label every intermediate value and the loss at the specified starting point.
- [ ] Find the derivative of every operation with respect to each input on a path to a trainable parameter. Show both local derivatives and derivatives of the final loss with respect to intermediate values.
- [ ] Obtain symbolic expressions and evaluate them at the given values. Report the gradient for (w) in both graphs and for (b) in the single-neuron graph.
- [ ] Independently estimate derivative values by perturbing one quantity at a time. Check a local derivative, an intermediate loss derivative, and each loss derivative with respect to a parameter. Record at least three perturbation sizes and the resulting errors.

### Test the limits of your procedure

- [ ] In the single-neuron graph, evaluate a weight update and a bias update separately, then together. Report initial and final loss and explain any differences between your predictions and observations.
- [ ] Add a branch by using the same weight in a second prediction on $x=-1, y=2$. Use the sum of the two losses as the objective and verify the shared weight gradient numerically.

## Done when

- [ ] Both diagrams contain the full forward and backward traces, your analytic gradients agree with numerical tests to a documented tolerance, and the shared-weight check shows that every path contributes.
