**--------------------------Strenghts in my code------------------------------**
1:
    Modularity, I have tried to keep the code as modular as possible without sacrificing function.

2: 
    Readability(? opinionated, but in my eyes the code is rather easy to follow on what it does and when it does it, mostly thanks to sticking to funcitons).

3: 
    **Cuztomizeable:** While part of the assignement and the extra tasks, the program became somewhat customizeable
        3.1, and it uses some of the customizing to ensure it can't get a wrong answer. 
        ( pegNumbersChanged ) in the askUserForGuess function ensures it always matches up with the pegs you have selected.

4:
    Error handling, the program doesn't crash when an answer isn't right, it just asks again.



**---------------------------------Weaknesses-----------------------------------**
1:
    Inconsistent variable naming, mixing camelCase, snake_case and some in ALLCAPS.

2:  
    It has a bit of hardcoded values ( color names and peg numbers ), they could have benefitted from being set as variables before the main() function.

3:
    Dragons! ..I mean, global variables.

4:
    No comments explaining what things does as you go _can_ make it a bit harder to read.

5:
    Error handling, there isn't really anything that actually handles errors. It just doesn't like it if things aren't exactly right.

6:
    Repetition in the console due to no form of console clears.

7:  
    There has also not been put a lot of effort into making sure the game looks nice outside of the "sheets"

8:
    Mixing of promises and async/await(?)

9:
    Use of things that can be resource intensive.


**-----------------------------------------------Reflections-----------------------------------------------**
1:
    The "exports.js" file is unneccessary but it is mostly just for experimentation.
    (At the time of writing, the only exports are COLOR and EVALUATION)

2:
    The code was made in a day (midnight to midnight), and there might still be a lot of unforseen things in the background.





**-----------------------Goals and practice for myself------------------------**
1:
    I've decided to try my hand on writing this in CommonJS rather than in mjs, this might hurt me or it might not.
2:
    Try to use varied ways to more clearly communicate to the player what something is.
        (Example: Showing [1 - RED], in red color.the legend for inputs )
3:
    Some actual use of RegEx in code, rather than just snippets.








**------------Tasks to complete for the assignement--------------**
**1: Add a splash screen** ✅
    1.1:
        Splash screen has kind of been made, but I have to rewrite a bit, as it stands it can work as a splash screen. But not as a menu. (The showSplashScreen (**now "showGameScreen**) function)
    1.2:
        Created the async function mainMenu, which takes the role for the splashscreen, the menu and the logic for handling: "start game", "toggle duplicates", "Set max guesses", "Quit",- And shows a legend with valid inputs for choosing each case.

**2: Rules of mastermind** ✅
    A: Agree on the number of guesses (max 10).
    B: Agree if duplicate pegs are allowed or not.
        2. solution: Menu lets player toggle duplicates, and freely choose anything under 10 guess attempts. **The default values are set to 10 guesses, and duplicates allowed**

**3: Problems with the code.** ✅
    Currently the player can input a sequence shorter or longer than the one needed. Only permit the inputs of the correct length.

**4: Partially correct problem** (✅I think..?)
    There is one mistake in the code that evaluates a guess. For example, if the secret sequence is 5,1,1,1 and the user guesses 5,5,5,5 the code will now tell the player they have one correct and three partially correct guesses. Change the code, so the player will be told they have one correct and three wrong.

**5: Prettify the code** ✅ ☒
    The current output isn't all that nice looking, do a xzibit.

**6: LEGEND** ✅
    Add a legend after the game board.

**7: Validate input of colors** ✅
    Let the player use "RED" instead of " 1 " for input.

**8: Post game summary** ✅? ☒
    Add a summary after the game, including information on wheter the player won or lost, or how well they did. etc.

**9: A way to re-play without quitting** ✅
    9.1:
        Menu? Menu.

**-------------------------------EXTRA CREDIT-------------------------------**
1:
    Let the player decide the number of elements in the hidden sequence. (✅?)

2:
    let the player decide the number of colors in the hidden sequence. ✅

    




