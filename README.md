# React Project - Trivia Quiz App

This is my take on Scrimba's React course Solo project named Quizzical.

As a matter of fact it represent my first ever fully fledged React App.

I intentionally kept the code as I originally wrote it in order to demonstrate my real skill level.
### At the current implentation the app demonstrates:

-   Use an API to fetch data: Currently using .then, promise-based fetch easily refactorable to async await for a modern database.
- Solid state management: All logic lives in App component and all data is in the state in this component.
- Use of Html entities to decode the data
- Visual UI feedback in the endgame using clsx for conditional rendering

### Planned improvements:

- As mentioned before: refactor .then to async
- Extract more functions to utils.js: decoding of the fetched data, data shaping.
- EventHandler gets data from the event target. To be refactored this to a prop-based handler.
- Add loading/error states.
- Improve accesibility with ARIA labels.

This was I great way for me to start learning React, and I am looking forward to work on the improvements mentioned.
