# Plan a Mars rover's route under uncertainty

Build a six-state environment and investigate how the preferred direction changes when rewards, discounting, or driving reliability change.

## Setup

Use Python and a plotting library. There are six locations in a line, numbered 0 through 5. Locations 0 and 5 are terminals with rewards 200 and 100 respectively. Interior locations initially pay 0. Collect the reward of the current location at each step, including a terminal reward once on arrival. An interior action attempts a one-location move left or right, with a misstep sending the rover one location in the opposite direction. Start with discount 0.4 and misstep probability 0.

## Tasks

### Compute and verify values

- [ ] Implement the transitions and reward schedule. Test both action distributions at interior states when the misstep probability is 0, 0.2, and 1. Verify that the rover stops at a terminal.
- [ ] Compute the state values and both state-action values for an always-left policy. Independently enumerate the return for a deterministic trip from two different start locations and compare.
- [ ] Compute the optimal policy and action values for every interior location. Display all six rewards and, for each interior location, show both action values and the chosen direction. Declare how you handle ties.

### Change the mission

- [ ] Sweep the discount from 0 to 0.99 and the misstep probability from 0 to 0.5. Identify a starting location and parameter ranges where the preferred direction changes or becomes a tie.
- [ ] Repeat with an interior reward of −10 and again with +10. Report how the changes affect the value of reaching a terminal versus remaining on the route.
- [ ] Simulate many runs from one selected interior state under its computed policy and compare the mean discounted return with the predicted value. Report the sample size and variability.

## Done when

- [ ] The deterministic returns and simulated stochastic returns support the computed values within a documented tolerance or sampling interval.
- [ ] Your route diagram and parameter sweep explain how at least two of the settings influence decisions.
