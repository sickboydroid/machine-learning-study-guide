# Recommend a movie from a few ratings

Learn latent movie and viewer features from observed ratings and build a ranking for a new viewer.

## Setup

Use NumPy, Pandas, and TensorFlow. Use `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/Week 2 Programming Assignment/Collaborative Filtering/data/`.

| Files | Contents |
| --- | --- |
| `small_movies_Y.csv`, `small_movies_R.csv` | Movie-by-viewer rating matrix and same-shaped observed-rating mask |
| `small_movies_X.csv`, `small_movies_W.csv`, `small_movies_b.csv` | Reference movie vectors, viewer vectors, and one bias per viewer for checking your objective |
| `small_movie_list.csv` | Matrix row index, title, mean rating, and rating count |

The numeric matrices have no headers. Load the movie list with its index column and confirm that it aligns with the rating rows.

## Tasks

### Check the objective

- [ ] Inspect matrix dimensions, observed rating values, and the number of ratings per movie and viewer. Describe how the mask determines which entries contribute to fitting.
- [ ] Implement the collaborative-filtering cost with latent movie features, latent viewer weights, and viewer biases. Use a half-sum squared error over observed ratings and half-scaled L2 penalties on the two latent parameter matrices. Your function should return a scalar for any shape-consistent batch.
- [ ] Write a vectorized TensorFlow version and check agreement with your initial implementation using a small hand-built example and a slice of the provided parameters. Test with zero and positive regularization, and verify that changing a masked rating leaves the objective unchanged.

### Fit and personalize

- [ ] Select a reproducible holdout of observed entries while keeping training observations for the evaluated movies and viewers. Compute movie means from the observed training entries and fit the model on centered ratings using an Adam training loop.
- [ ] Track training objective and compare held-out rating error against a movie-mean baseline. Inspect how changing the regularization affects the ranking and errors.
- [ ] Add one viewer column with your ratings for at least eight known films, including films you rate highly and poorly. Refit with your profile, recover scores on the original rating scale, and list ten titles you left unrated. Include each title's rating count and compare the results to a popularity-based ranking.
- [ ] Change one personal rating and retrain under the same settings. Describe which recommendations are stable and which move.

## Done when

- [ ] Both objective implementations pass the mask and regularization checks, and the observed training entries are the only rating targets used in fitting.
- [ ] You can reproduce the ranked list, the baseline comparison, and the response to your changed preference.
