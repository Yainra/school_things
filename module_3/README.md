**HANGMAN STRENGHTS**
1: Can be played again without having to run the program/file.

2: Accepts the answer even if the player writes "ae".

3: Accepts the answer regardless of lower or uppercase.

4: Potentially a weakness, depending on who is reading the code. But there are a lot of comments that could potentially be slashed.

5: The English wordlist is themed around Futurama(the animation series) ╰(*°▽°*)╯


**HANGMAN WEAKNESSES**
1: There is a 1/100 chance the game can't be completed while the language is set to English. (due to one of the words in [words.txt] containing a 9. This can be remidied by including a 9in the regular expression found on line 105.)

2: The wordlists can't be interchanged between the languages (Norwegian can't guess the English words and vice-versa).

3: Potentially a strenght, depending on who is reading the code. But there are a lot of comments that could potentially be slashed.


**HANGMAN REDUNDANT THINGS**
1: In the regular expression, the uppercase is not needed due to the .toLowerCase



**HANGMAN MODULE 3 TASKS**
_tasks to complete_

1:
Refactor the code. Remember that we are optimizing for readability and want to see you using functions in a good way.
(refactoring is a perpetual hellscape, never finished, never done. It just keeps going and going)


2:
The player should be given an option of languages. The code for supporting this should be in a separate file. (remember import)
**Solved (8/3/23)**
Solution is a bit hacky though, not due to the words themselves, but rather due to the importing of the .txt documents.


3:
Do not accept the same letter twice.
**Solved (5/3/23)**


4:
Fix the glitch in the graphics.
**Solved (7/3/23)**
After a point the support beam moved to the right, fixed and for safety I also added another \ to his left leg and left arm.


5:
There is a bug that makes it so that the final drawing is not displayed, fix this bug.
**Solved (7/3/23)**


6:
Extend the number of attempts the player has to guess the word (remember that extends implies after the existing and that each attempt is associated with a graphical representation)
**Solved (8/3/23)**
Solution, added in more steps for the " +---+ " top support beam.


**BONUS CHALLENGE:**
Retrieve the list of possible words at startup from the file words.txt. You may have to move the file to a suitable folder. (tip: readFileSync )



**BONUS CHALLENGES FOR MYSELF**
1:
Add a choice wheter to restart the game or quit.
**Done (7/3/23)**


2:
Add a timer to the game to limit how long the player has to guess the word.

3:
Add difficulty levels that increase the length of the word and/or reduce the number of guesses the player has.

4:
Implement a (basic) hint system that provides clues about the word the player is trying to guess. (Likely revealing one letter of what the player is currently guessing).

5:
Allow the player to choose a category for the word they will be guessing (e.g. animals, countries, movies, etc.).

6:
Add a trackers for different things, total rounds played (attempted guesses), rounds won, rounds lost, players favourite letter was x.
**partially solved**
Only added in total rounds played and attempts at guessing letters.