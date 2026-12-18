# Plan a Mars rover's route

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Calculate which direction gives a rover the better expected reward from each location.

## Setup

Use Python and the track below. Collect the reward at your current location, then move one position or stop if you are at a terminal. A misstep moves the rover one position opposite its chosen direction. Start with a discount of 0.4 and a misstep probability of 0.

![Rover track with positions 0 through 5, a reward of 200 at the left terminal and 100 at the right terminal. Interior positions pay zero and allow both directions.](../figures/ml-rover-states.png)

## Tasks

1. **Check a fixed policy.** Calculate the expected returns for always moving left. For two starting locations, compare your values with the returns from tracing the deterministic trip by hand.
2. **Find the best action.** Calculate both action values at each interior location. Each value represents taking that direction once and following an optimal policy afterward. Draw the preferred directions and record how you handle ties.
3. **Change the conditions.** Run three comparisons against the starting setup. Use a discount of 0.9, a cost of 10 at each interior step, and a 20% misstep chance, changing one setting at a time. Record whether the preferred actions change.

## Done when

- Your track diagram and values agree with the hand-checked trips and show what happens when the conditions change.
