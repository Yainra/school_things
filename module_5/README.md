Notes

**(1)**
    Seeing as the code I originally wrote for fullhouse does not care about the last two dice in an array if there were five dice of equal value, I decided to just repurpose my original code for the yatzy check to check here for five dice of equal value too.

    TL;DR, a yatzy can now be used on full house.


**(2)**
    The result for "TOTAL SUM" will display as intended only after the player has used a rule on the top of the sheet and at the bottom of it.
    upper- and lowerPart both have their value set to -1 as long as they are empty. Which is fine for both SUM of upper and lower, as both remain hidden until they are less than 0.
        The fix _should_ be rather simple, but I won't spend time on it when already late.


**Thoughts about my code**
Overall I ended up rather happy with it, even if there are many cases I have not managed to test properly as it stands. Unforseen bugs might creep around.

**Strenghts**
1:
    The code successfully forces the player to use a rule not already chosen,

2:
    The yatzysheet is tidy and will always be as big, regardless of value.

**Weaknesses**
1:
    The code is hastily thrown together and likely has many a bug.

2:
    Required too much caffeine.



**UNSURE**
1:
    The yatzy and fullhouse functions.

2:
    The process of the game quitting as it should.