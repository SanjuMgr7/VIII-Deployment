# VIII - Deployment

[![Unit tests](https://github.com/SanjuMgr7/VIII-Deployment/actions/workflows/tests.yml/badge.svg)](https://github.com/SanjuMgr7/VIII-Deployment/actions/workflows/tests.yml)
[![Coverage Status](https://coveralls.io/repos/github/SanjuMgr7/VIII-Deployment/badge.svg?branch=main)](https://coveralls.io/github/SanjuMgr7/VIII-Deployment?branch=main)

Course exercise: unit tests + CI pipeline for a small JavaScript utility library.
The library code is in `src/` (by Petri Rantanen, Apache 2.0). I did not change it.

I only tested 10 functions. I picked them for an imagined app called BarberBook,
a booking site for a small barbershop (sign up, choose services, book a time,
price with VAT, SMS reminder, day view for the barbers). The report with the
prioritization is returned in eLAB.

## Tested functions

- `isEmail` - src/validation/emailValidationUtils.js
- `hasMinimumLength` - src/validation/passwordValidationUtils.js
- `isNumeric` - src/validation/stringValidationUtils.js
- `addMinutes` - src/dates/addDateUtils.js
- `isBefore`, `isAfter`, `isSameDay` - src/dates/compareDateUtils.js
- `formatTime` - src/dates/formatDateUtils.js
- `sum` - src/math/statisticsUtils.js
- `roundTo` - src/math/roundingUtils.js

Each function has its own file in `test/`.

## How to run

Needs Node.js 22 or newer. No extra packages, the tests use Node's own
test runner (`node:test`).

```
npm ci
npm test
npm run coverage
```

`npm run coverage` also writes `lcov.info`, which is sent to Coveralls in CI.

## Bugs

I found 8 bugs, they are in the [issues](https://github.com/SanjuMgr7/VIII-Deployment/issues).
The tests that fail because of a bug are marked with `todo` and the issue number.
They still run and show the error in the log but don't make the build fail.

## CI

The workflow is in `.github/workflows/tests.yml`. It runs on push and pull
request to main, on Node 22 and 24. The Node 24 job sends coverage to
Coveralls using the `GITHUB_TOKEN` from GitHub, so no tokens are saved in the repo.
