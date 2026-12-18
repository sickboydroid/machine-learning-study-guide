# Recommend a movie from a few ratings

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Learn from a table of past ratings and use your own ratings to recommend ten unseen titles.

## Setup

Use NumPy, Pandas, and TensorFlow. Load files from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/Week 2 Programming Assignment/Collaborative Filtering/data/`.

| Files | Contents |
| --- | --- |
| `small_movies_Y.csv`, `small_movies_R.csv` | Movie-by-viewer ratings and observed-rating mask |
| `small_movies_X.csv`, `small_movies_W.csv`, `small_movies_b.csv` | Reference movie vectors, viewer vectors, and viewer biases |
| `small_movie_list.csv` | Movie row index, title, mean rating, and rating count |

The numeric matrices have no headers. In the rating mask, 1 means a rating is present.

## Tasks

1. **Check the objective.** Predict ratings from the dot product of the movie and viewer vectors plus the viewer bias. Implement the cost using half the sum of squared errors over observed ratings and an L2 penalty of half the regularization strength times the squared norm of the movie and viewer parameters, excluding biases. Compare with a vectorized TensorFlow version and test that editing a masked rating leaves the cost unchanged.
2. **Fit the model.** Hold back 10% of observed ratings while keeping each evaluated viewer and movie represented in training. Center observed training ratings by each movie's training mean and fit the model with Adam. Compare held-out RMSE with a movie-mean baseline on the original rating scale.
3. **Make it personal.** Add a viewer column with ratings for at least eight movies. Refit and rank the top ten titles you left unrated on the original rating scale. Compare your personalized list with a list ranked by number of ratings.

## Done when

- Both cost implementations agree, and you can reproduce your personalized list of unrated movies.
