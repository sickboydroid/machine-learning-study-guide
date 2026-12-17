# Recommend a movie from a few ratings

Learn from a table of past ratings and use your own ratings to recommend ten unseen titles.

## Setup

Use NumPy, Pandas, and TensorFlow. Load files from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/Week 2 Programming Assignment/Collaborative Filtering/data/`.

| Files | Contents |
| --- | --- |
| `small_movies_Y.csv`, `small_movies_R.csv` | Movie-by-viewer ratings and observed-rating mask |
| `small_movies_X.csv`, `small_movies_W.csv`, `small_movies_b.csv` | Reference movie vectors, viewer vectors, and viewer biases |
| `small_movie_list.csv` | Movie row index, title, mean rating, and rating count |

The numeric matrices have no headers.

## Tasks

1. **Check the objective.** Implement the collaborative-filtering cost with rating errors on observed entries, viewer biases, and L2 penalties on the movie and viewer vectors. Compare your implementation with a vectorized TensorFlow version on small fixtures and check that masked entries have no effect.
2. **Fit the model.** Center observed training ratings by each movie's training mean and fit the model with Adam. On held-out observed entries, compare its rating error with the movie-mean baseline.
3. **Make it personal.** Add a viewer column with ratings for at least eight movies. Refit and rank the top ten titles you left unrated on the original rating scale. Look at how the list compares with popular movies.

## Done when

- Both cost implementations agree, and you can reproduce your personalized list of unrated movies.
