/*
 * vid ref https://www.youtube.com/watch?v=gG8y_e6t0G4
 */

// each theme contains five arrays for the five story parts.
const FARM_THEME = 
{
    character: ["The otter", "The raccon", "The lizard", "His sister", "My teacher", "The elephant", "The batman"],
    action:    ["jumpped", "ate", "danced with", "froze", "doesn't like", "kissed"],
    adjective: ["sad", "scary", "goofy", "slimy", "barking", "fat"],
    object:    ["mirror", "ginseng", "coin", "frog", "squirrel", "worm"],
    place:     ["in the farm", "on the bus", "in my plate", "in my moma's house", "on the railway", "on the rooftop"]
  };

const SPACE_THEME = 
{
    character: ["Astronaut", "A martian", "Moon", "A star", "The rocket", "An alien"],
    action:    ["flew to", "landd on", "orbited", "crashed into", "discovered", "danced on"],
    adjective: ["a shiny", "a glowing", "a mysterious", "a giant", "a tiny", "a colorful"],
    object:    ["black hole", "crater", "spaceship", "comet", "satellite", "moon rock"],
    place:     ["near galaxy", "inside the crater", "above the stars", "below the rings"]
    };

// class storymaker
// core class that manages story data, user choices, and UI updates

class StoryMaker {
   constructor(themes, partNames, elementIds) {
        this.themes = themes;               //  farm: , space: 
        this.partNames = partNames;          // 'character','action','adjective','object','place'
         this.currentTheme = 'farm';           // active theme key
          this.selectedIndices = {};            // will be initialised in resetindices()

        // DOM elements
        this.partButtons = {};
        partNames.forEach(part => {
            this.partButtons[part] = document.getElementById(elementIds[part]);
           
        });
             
           this.storyOutput = document.getElementById(elementIds.storyOutput);

        // Initialize indices to zero
          this.resetIndices();

        // bind methods to preserve 'this' in event listeners
         this.cycle = this.cycle.bind(this);
         this.generateStory = this.generateStory.bind(this);
         this.randomStory = this.randomStory.bind(this);
          this.reset = this.reset.bind(this);
          this.speakStory = this.speakStory.bind(this);
          this.switchTheme = this.switchTheme.bind(this);
    }
    resetIndices() {
        this.partNames.forEach(part => {
            this.selectedIndices[part] = 0;
        });
    }


    //returns the word array using 'character'@returns {string[]}
       getPartArray(part) {
        return this.themes[this.currentTheme][part];
    }

    //  update the text of a single part button according to its current index - @param {string} part    
    updateButton(part) {
        const array = this.getPartArray(part);
        this.partButtons[part].textContent = array[this.selectedIndices[part]];
    }

    // updates all part buttons to reflect current indices
      updateAllButtons() {
        this.partNames.forEach(part => this.updateButton(part));}
     
   // cycles to a next word for the given part using - @param {string} 
    cycle(part) {
        const array = this.getPartArray(part);
        this.selectedIndices[part] = (this.selectedIndices[part] + 1) % array.length;
        this.updateButton(part);
    }

    // create cmplete sentence from chosen words - @returns {string}
     
    
    assembleSentence() {
        const parts = this.partNames.map(part => {
            const array = this.getPartArray(part);
            return array[this.selectedIndices[part]];
        });
        return parts.join(' ') + '.';
    }

    generateStory() {
        this.storyOutput.textContent = this.assembleSentence();
    }

    // randmozingn all part selection  
    randomStory() {
        this.partNames.forEach(part => {
            const array = this.getPartArray(part);
              this.selectedIndices[part] = Math.floor(Math.random() * array.length);
        });
          this.updateAllButtons();
               this.generateStory();
     }

    // resets all parts to the first word and clears the story output.
     
      reset() {
         this.resetIndices();
         this.updateAllButtons();
          this.storyOutput.textContent = 'Press a category to start!';
        }
    //speaks out the current story aloud using the web speech API
     speakStory() {
        const sentence = this.assembleSentence();
     
        if (!sentence.trim()) return;

        // cancel any ongoing speech to avoid overlapping
          window.speechSynthesis.cancel();
      
        // set upfor a speech to makeit sound good changing pitch andt empo
        const utterance = new SpeechSynthesisUtterance(sentence);
        utterance.rate = 0.9;      
          utterance.pitch = 1.3;    
           window.speechSynthesis.speak(utterance);
         }

    //toggles between farm and space themes, resets indices, and updates buttons.

    switchTheme() {
             this.currentTheme = (this.currentTheme === 'farm') ? 'space' : 'farm';
         this.resetIndices();
          this.updateAllButtons();
          this.storyOutput.textContent = 'Theme changed, Choose new words!';
    }
// attaches event listeners to DOM elements, calling it after the instance is created.
       attachEvents() {
        // part buttons
        this.partNames.forEach(part => {
            this.partButtons[part].addEventListener('click', () => this.cycle(part));
        });

    
        document.getElementById('generateBtn').addEventListener('click', this.generateStory);
        document.getElementById('randomBtn').addEventListener('click', this.randomStory);
        document.getElementById('resetBtn').addEventListener('click', this.reset);
        document.getElementById('speakBtn').addEventListener('click', this.speakStory);
        document.getElementById('themeBtn').addEventListener('click', this.switchTheme);
        }

    //initialize the ui so sets button texts and displays welcome message.
   
    initUI() {
        this.updateAllButtons();
        this.storyOutput.textContent = 'Click any button to cycle the words';
    }
}
// applictaion entry point

document.addEventListener('DOMContentLoaded', () => {
    // define story parts
    const partNames = ['character', 'action', 'adjective', 'object', 'place'];

    // map each part to its button id
    const buttonIds = {
        character: 'characterBtn', action: 'actionBtn', adjective: 'adjectiveBtn', object: 'objectBtn',  place: 'placeBtn',
        storyOutput: 'storyOutput'
    };

    //  main app instance with both themes
    const app = new StoryMaker(
        { farm: FARM_THEME, space: SPACE_THEME },
       
        partNames, buttonIds  );

    // settint up event listeners and initialize display
    app.attachEvents();
    app.initUI();
});