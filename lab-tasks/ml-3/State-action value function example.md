# Plan a Mars rover's route

Calculate which direction gives a rover the better expected reward from each location.

## Setup

Use Python. The rover occupies positions 0 through 5 and can move one location left or right. Collect the reward at your current location. Interior locations pay zero. At locations 0 and 5, collect 200 and 100 respectively, then stop. A misstep moves the rover one position opposite its chosen direction. Start with a discount of 0.4 and a misstep probability of 0.

![Rover track with positions 0 through 5, a reward of 200 at the left terminal and 100 at the right terminal. Both directions are available at interior positions.](../figures/ml-rover-states.png)

## Tasks

1. **Check a fixed policy.** Calculate the expected returns for always moving left. For two starting locations, compare your values with the returns from tracing the deterministic trip by hand.
2. **Find the best action.** Calculate both action values at each interior location and draw the preferred directions on the track. Record how you handle tied values.
3. **Change the conditions.** Compare routes after changing the discount, adding a cost of 10 at each interior step, and adding a 20% chance of a misstep. Record how each change affects the action values.

## Done when

- Your track diagram and values agree with the hand-checked trips and show what happens when the conditions change.
