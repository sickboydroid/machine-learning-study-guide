# Track how a weight changes the loss

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Find the gradient of a small network and check it by changing the weights yourself.

## Setup

Use Python, with SymPy for symbolic calculations.

Start the scalar graph at $w=3$. Start the neuron graph with $x=2$, $w=-2$, $b=8$, and $y=1$. In both graphs, $J$ is the final loss.

![Two computation graphs. In the scalar graph, a equals 2 plus 3w and J equals a squared. In the neuron graph, c equals w times x, a equals c plus b, d equals a minus y, and J equals half of d squared.](../figures/ml-backprop-graphs.png)

## Tasks

1. **Fill in the forward pass.** Use the starting values to calculate and record each node value for both graphs.
2. **Work backward.** For each arrow on the path from a parameter to the loss, record how the receiving node changes with the input from the previous node. Then record how the loss changes with each intermediate value. Report the loss gradient for $w$ in both graphs and for $b$ in the neuron.
3. **Check by perturbing a parameter.** Estimate each loss gradient using parameter changes of 0.01 and 0.0001, changing one parameter at a time. Compare both estimates with the backward pass.

## Done when

- Each graph has a complete value and derivative trace, and its parameter gradients agree with your numerical checks to a stated tolerance.
