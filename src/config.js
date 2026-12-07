// Site-wide switches.
//
// The book-to-skill system and how titles evolve are still confidential
// (see docs/public-description.md). Set SHOW_SECRET_FEATURES to false before
// putting this site on the public internet, and back to true at launch, when
// books become the headline.
export const SHOW_SECRET_FEATURES = false;

// Where the "Join" forms should go. Leave empty until there is a real inbox or
// form service; the form then just thanks the visitor without sending anything.
export const SIGNUP_ENDPOINT = '';

// Shows the "Become a Grimoirist" section for authors, the "I write books" choice in
// the join form and the author FAQ. Its wording never mentions spells unless
// SHOW_SECRET_FEATURES is also on.
export const SHOW_GRIMOIRISTS = true;
