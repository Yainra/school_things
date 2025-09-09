**Text-based Adventure Game Documentation**
    This is a text-based adventure game written in JavaScript. It is a console-based game where players can interact with various locations and objects, and can perform actions such as kicking, talking, taking, using, and inspecting objects. The game uses a simple command structure to parse user input and provide feedback accordingly. The game is still in development and this documentation covers the current progress and folder structure.


**Folder Structure**
    The folder structure for the project is as follows:

module4
│   README.md
│   Ideas.txt
│
└───CODE
    └───javascript
        │   game.mjs
        |   globalExports.mjs
        |   player.mjs
        |   combat.mjs
        |   equipment.mjs
        |          
        │
        ├───enemies
        │       slimes.mjs
        |       critters.mjs
        │       humanoids.mjs
        │
        └───locations
        |        locationHallway.mjs
        |        locationScienceLab.mjs
        |        locationStart.mjs
        |        locationLibrary.mjs
        |        
        |
        |
        └─────────test_and_scrap_folder
        |           ideas.txt (map and legend)
        |
        |
        └─────────unused locations
                //locationArtRoom.mjs
                //locationComputerLab.mjs
                //locationGym.mjs
                //locationMusicRoom.mjs
                //locationPrincipalOffice.mjs



**MODULES FOUND IN THIS PROJECT**

**game.mjs**
    The game.mjs file is the main entry point for the game. It contains the game loop, location handling, command parsing, and game update logic. The player object and its properties, such as health and inventory, are also managed within this file.

**player.mjs**



**slimes.mjs**
    The slimes.mjs file contains definitions for various slime-based enemies that the player may encounter in the game. Each slime type has its own unique properties and abilities, such as attack power, defense, and special abilities.

**humanoids.mjs**
    The humanoids.mjs file is intended to contain definitions for various humanoid-based enemies that the player may encounter in the game. As of now, the file is created, but no enemies have been defined yet. In future development, each humanoid enemy type will have its own unique properties and abilities, similar to the slime-based enemies found in the slimes.mjs file.

**Locations**
    The game has several pre-defined locations that players can explore, each represented by a separate .mjs file. Each location file defines the location's properties, such as its name, description, and the objects or characters that can be interacted with.

**_Location Files_**
    The following location files have been created but are not yet fully implemented:

locationArtRoom.mjs
locationComputerLab.mjs
locationGym.mjs
locationHallway.mjs
locationLibrary.mjs
locationMusicRoom.mjs
locationPrincipalOffice.mjs
locationScienceLab.mjs
locationStart.mjs

    Each of these files is meant to represent a unique location in the game. Currently, the files have been created, but their contents are still being developed. When completed, each file will define the location's properties, such as its name, description, and the objects or characters that can be interacted with.

    As development progresses, be sure to update the documentation to include details about the implemented locations and any unique gameplay elements associated with them.

**User Input and Commands**
    Players interact with the game using text commands. The game recognizes a predefined set of commands, such as "kick", "talk", "take", "use", "go", "investigate", These commands are used in combination with objects or characters in the game to perform actions.

    The game loop in game.mjs handles user input by parsing the input, matching it with a command, and executing the corresponding action. If the action is valid, the game provides appropriate feedback to the player. Otherwise, the game informs the player that the action does not have any effect.

**Future Work**
    As the game is still in development, more features and content can be added to expand the gameplay experience. This may include:

    Adding more locations and fleshing out their interactions and descriptions.
    Implementing additional enemies and expanding the combat system.
    Creating a more robust inventory system, allowing players to pick up, use, and combine items.
    Adding puzzles and challenges for players to solve in order to progress through the game.
    Enhancing the command parsing system to better understand user input and provide more helpful feedback.