# Track how a weight changes the loss

Find the gradient of a small network and check it by changing the weights yourself.

## Setup

Use Python, with SymPy for symbolic calculations.

| Graph | Operations | Starting values |
| --- | --- | --- |
| Scalar | $a=2+3w$, $J=a^2$ | $w=3$ |
| Single neuron | $c=wx$, $a=c+b$, $d=a-y$, $J=d^2/2$ | $x=2$, $w=-2$, $b=8$, $y=1$ |

## Tasks

1. **Draw the forward pass.** Draw both computation graphs and record the value of every node at the given inputs.
2. **Work backward.** Find the local derivative at each relevant operation and the derivative of the loss with respect to each intermediate value. Use the graph to report the weight gradient in both examples and the bias gradient in the neuron.
3. **Check by perturbing a parameter.** Estimate each loss gradient by changing one parameter at a time. Compare with your backward pass as the perturbation gets smaller.

## Done when

- Each graph has a complete value and derivative trace, and its parameter gradients agree with your numerical checks to a stated tolerance.
