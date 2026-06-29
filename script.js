// ============================================================================
// CyberGuard - Password Strength Checker
// Advanced Password Analysis Engine
// ============================================================================

/**
 * Common passwords database (most common weak passwords)
 * In production, this would come from a secure API
 */
const COMMON_PASSWORDS = new Set([
    'password', '123456', '12345678', 'qwerty', 'abc123', 'monkey', 'letmein',
    'trustno1', 'dragon', '123123', '111111', 'iloveyou', 'master', 'sunshine',
    'ashley', 'bailey', 'freedom', 'princess', 'football', 'shadow', 'michael',
    'superman', 'batman', 'pass1234', 'password123', '123456789', '1234567',
    'admin', 'root', 'toor', 'pass', 'login', 'welcome', 'hello', 'access',
    'qweasd', 'asdqwe', 'zxcvbnm', 'asdfgh', 'qazwsx'
]);

/**
 * Common keyboard sequences to detect
 */
const KEYBOARD_SEQUENCES = [
    'qwerty', 'qwertyuiop', 'asdfgh', 'asdfghjkl', 'zxcvbnm', 'zxcvbnmasdfgh',
    'qweasd', 'asdqwe', '123456', '654321', '1234567', '12345678', '123456789',
    '0987654', '098765432', 'qazwsx', 'wsxedc', 'edcrfv', 'rfvtgb'
];

/**
 * Common dictionary words for detection
 */
const DICTIONARY_WORDS = [
    'about', 'action', 'admin', 'after', 'again', 'agent', 'agree', 'ahead',
    'allow', 'alone', 'along', 'alter', 'angel', 'anger', 'angle', 'angry',
    'alone', 'album', 'alert', 'alibi', 'alien', 'align', 'alike', 'alive',
    'apple', 'apply', 'arena', 'argue', 'array', 'arrow', 'aside', 'asset',
    'atlas', 'audio', 'audit', 'avoid', 'award', 'aware', 'beach', 'beast',
    'began', 'begin', 'being', 'below', 'bench', 'birth', 'black', 'blade',
    'blame', 'blank', 'blast', 'blaze', 'bleed', 'blend', 'bless', 'blind',
    'block', 'blood', 'board', 'boost', 'booth', 'bound', 'brain', 'brand',
    'brass', 'brave', 'bread', 'break', 'breed', 'brief', 'bring', 'broad',
    'broke', 'brown', 'build', 'built', 'buyer', 'cable', 'calif', 'camel',
    'canal', 'candy', 'canoe', 'canon', 'cards', 'cargo', 'carry', 'carve',
    'catch', 'cause', 'cease', 'cedar', 'chain', 'chair', 'chalk', 'champ',
    'chant', 'chaos', 'charm', 'chart', 'chase', 'cheap', 'cheat', 'check',
    'cheek', 'cheer', 'chess', 'chest', 'chief', 'child', 'chili', 'china',
    'chose', 'chunk', 'churn', 'cigar', 'civic', 'civil', 'claim', 'clamp',
    'clang', 'clash', 'clasp', 'class', 'clean', 'clear', 'click', 'cliff',
    'climb', 'cling', 'cloak', 'clock', 'clone', 'close', 'cloth', 'cloud',
    'coach', 'coast', 'coral', 'corgi', 'corks', 'couch', 'cough', 'could',
    'count', 'court', 'coven', 'cover', 'crack', 'craft', 'cramp', 'crane',
    'crash', 'crate', 'crave', 'crawl', 'crazy', 'cream', 'creed', 'creek',
    'crime', 'crisp', 'croak', 'crock', 'crook', 'crops', 'cross', 'crouch',
    'crowd', 'crown', 'crude', 'cruel', 'crush', 'crust', 'curve', 'cycle',
    'cyber', 'daily', 'dairy', 'daisy', 'dance', 'dated', 'dates', 'datum',
    'deals', 'dealt', 'death', 'debut', 'decor', 'decay', 'decoy', 'decry',
    'defer', 'deify', 'delay', 'delta', 'dense', 'depot', 'depth', 'derby',
    'desks', 'depth', 'derek', 'desert', 'deter', 'detox', 'deuce', 'device',
    'devil', 'diary', 'dicey', 'dicks', 'diner', 'dingy', 'diode', 'dip',
    'dirty', 'disco', 'ditch', 'ditto', 'divas', 'diver', 'dizzy', 'docks',
    'dodge', 'doing', 'dolls', 'donor', 'doors', 'dopey', 'dorms', 'dorky',
    'doubt', 'dough', 'douse', 'dowel', 'dower', 'downs', 'downy', 'dowry',
    'dozen', 'draft', 'drain', 'drake', 'drama', 'drank', 'drape', 'drat',
    'drawl', 'drawn', 'dread', 'dream', 'dress', 'dried', 'drier', 'drift',
    'drill', 'drink', 'drive', 'droit', 'droll', 'drone', 'drool', 'droop',
    'drops', 'dross', 'drove', 'drown', 'drugs', 'drums', 'drunk', 'drupe',
    'ducks', 'dummy', 'dumps', 'dumpy', 'dunce', 'dunes', 'dunks', 'dusky',
    'dusts', 'dusty', 'duvet', 'dwarf', 'dwell', 'dying', 'eager', 'eagle',
    'early', 'earth', 'eased', 'easel', 'eater', 'eaves', 'ebony', 'echo',
    'eclat', 'edged', 'edges', 'edict', 'edify', 'edits', 'egged', 'eider',
    'eight', 'eject', 'eland', 'elate', 'elbow', 'elder', 'elect', 'elegy',
    'elemi', 'elfin', 'elite', 'elope', 'elude', 'email', 'embark', 'embed',
    'ember', 'embryo', 'emcee', 'emery', 'emirs', 'emits', 'emote', 'empty',
    'enact', 'ended', 'endew', 'endow', 'endue', 'enemy', 'enjoy', 'ennui',
    'ensue', 'enter', 'entry', 'envoy', 'epics', 'epoch', 'epoxy', 'equal',
    'equip', 'erase', 'ergot', 'erode', 'error', 'erupt', 'essay', 'ester',
    'ether', 'ethic', 'evade', 'evens', 'event', 'every', 'evict', 'evoke',
    'exact', 'exalt', 'exams', 'excel', 'expat', 'expel', 'exude', 'exult',
    'eying', 'fable', 'faced', 'facer', 'faces', 'facet', 'fades', 'fails',
    'faint', 'fairs', 'fairy', 'faith', 'faked', 'faker', 'fakes', 'falls',
    'false', 'famed', 'fancy', 'fangs', 'fared', 'fares', 'farms', 'farce',
    'fatal', 'fated', 'fates', 'fatso', 'fatty', 'fault', 'fauna', 'favor',
    'faxed', 'faxes', 'fears', 'feast', 'feats', 'feeds', 'feels', 'feign',
    'feint', 'feline', 'fells', 'felon', 'felts', 'femme', 'femur', 'fence',
    'fends', 'ferns', 'ferry', 'fetal', 'fetch', 'feted', 'fetes', 'fetid',
    'fetus', 'feuds', 'fever', 'fewer', 'fiber', 'fickle', 'field', 'fiend',
    'fiery', 'fifes', 'fifth', 'fifty', 'fight', 'filed', 'files', 'fills',
    'films', 'filmy', 'filth', 'final', 'finch', 'finds', 'fined', 'finer',
    'fines', 'fires', 'firms', 'first', 'fishy', 'fists', 'fixed', 'fixer',
    'fixes', 'fizzy', 'fjord', 'flack', 'flags', 'flail', 'flair', 'flake',
    'flaky', 'flame', 'flams', 'flank', 'flaps', 'flare', 'flash', 'flask',
    'flats', 'flaws', 'flaxen', 'flays', 'fleas', 'fleck', 'flees', 'fleet',
    'flesh', 'flick', 'flies', 'fling', 'flint', 'flips', 'flirt', 'float',
    'flobs', 'flock', 'floes', 'flood', 'floor', 'flops', 'flora', 'flour',
    'flout', 'flows', 'flubs', 'fluff', 'fluid', 'fluke', 'flung', 'flush',
    'flute', 'foals', 'foams', 'foamy', 'focal', 'focus', 'fogey', 'foggy',
    'foils', 'foist', 'folds', 'folio', 'folks', 'folly', 'fonts', 'foods',
    'fools', 'foots', 'foray', 'force', 'fords', 'forge', 'forgo', 'forks',
    'forms', 'forte', 'forth', 'forty', 'forum', 'fossil', 'fouls', 'found',
    'fount', 'fours', 'fowls', 'foxes', 'foyer', 'frail', 'frame', 'franc',
    'frank', 'fraud', 'frays', 'freak', 'freed', 'freer', 'frees', 'fresh',
    'frets', 'friar', 'friars', 'fried', 'fries', 'frill', 'frisk', 'frizz',
    'frock', 'frogs', 'frond', 'front', 'frost', 'froth', 'frown', 'froze',
    'fruit', 'fryer', 'fudge', 'fuels', 'fully', 'fumes', 'funds', 'fungi',
    'funky', 'funny', 'furls', 'furor', 'furry', 'fused', 'fuses', 'fussy',
    'fuzzy', 'gable', 'gadge', 'gaily', 'gains', 'gales', 'gales', 'games',
    'gamma', 'gangs', 'gapes', 'garbs', 'gates', 'gauge', 'gaunt', 'gauze',
    'gazes', 'gears', 'gecko', 'geese', 'genes', 'genie', 'genre', 'gents',
    'genus', 'germs', 'geyser', 'ghost', 'ghoul', 'giant', 'gibed', 'giber',
    'gibes', 'giddy', 'gifts', 'gig', 'giggle', 'gills', 'gilts', 'gimmick',
    'ginger', 'gingko', 'ginkgo', 'giraffe', 'girds', 'girls', 'girth',
    'gismo', 'given', 'giver', 'gives', 'gizmo', 'glace', 'glade', 'glands',
    'glare', 'glass', 'glaze', 'gleam', 'glean', 'glebe', 'glees', 'glide',
    'glimmer', 'glimpse', 'glint', 'glitch', 'glitter', 'gloat', 'globe',
    'globs', 'gloom', 'glory', 'gloss', 'glove', 'gloves', 'glowed', 'glower',
    'glows', 'glued', 'glues', 'glum', 'glummer', 'gluts', 'glyph', 'gnail',
    'gnarl', 'gnash', 'gnat', 'gnats', 'gnawed', 'gnawer', 'gnaws', 'gnome',
    'gnomes', 'goad', 'goads', 'goals', 'goats', 'goblet', 'goblin', 'gobs',
    'god', 'godly', 'gods', 'godsend', 'goers', 'goes', 'goggle', 'going',
    'goiter', 'gold', 'golden', 'golds', 'golf', 'golfs', 'gone', 'goner',
    'gongs', 'gonna', 'good', 'goody', 'gooey', 'goof', 'goofs', 'goofy',
    'goon', 'goons', 'goose', 'goosestep', 'gophers', 'gorge', 'gorgeous',
    'goring', 'gorilla', 'gormandize', 'gorsy', 'gory', 'gosh', 'goshawk',
    'gosling', 'gospel', 'gospels', 'gossip', 'got', 'gothic', 'gotten',
    'gouge', 'gouges', 'goulash', 'gourd', 'gourds', 'gourmet', 'gout',
    'govern', 'governs', 'gown', 'gowns', 'grab', 'grabs', 'grace', 'graces',
    'gracious', 'grackle', 'grad', 'grade', 'graded', 'grader', 'grades',
    'gradual', 'graduate', 'grads', 'graft', 'grafts', 'grail', 'grain',
    'grains', 'grainy', 'gram', 'grammar', 'grams', 'gran', 'granary',
    'grand', 'grande', 'grandson', 'granite', 'granny', 'grant', 'grants',
    'grape', 'grapes', 'grapevine', 'graph', 'graphs', 'grapple', 'grasp',
    'grasps', 'grass', 'grassy', 'grate', 'grated', 'grateful', 'grater',
    'grates', 'gratify', 'grating', 'gratis', 'gratitude', 'gratuity', 'grave',
    'graved', 'gravel', 'gravelly', 'graven', 'graver', 'graves', 'gravest',
    'gravia', 'gravid', 'gravity', 'gravy', 'gray', 'grayed', 'grayer',
    'grayest', 'graying', 'grayish', 'grays', 'graze', 'grazed', 'grazer',
    'grazes', 'grazing', 'grease', 'greased', 'greaser', 'greases', 'greasy',
    'great', 'greater', 'greatest', 'greats', 'grebe', 'greed', 'greedy',
    'greek', 'greeks', 'green', 'greenback', 'greened', 'greener', 'greenery',
    'greenest', 'greening', 'greens', 'greensward', 'greet', 'greeted',
    'greeter', 'greeting', 'greets', 'gregarious', 'grenade', 'grenades',
    'grenadier', 'grew', 'grey', 'greys', 'grid', 'griddle', 'gridlock', 'grids',
    'grief', 'griefs', 'grievance', 'grieve', 'grieved', 'griever', 'grieves',
    'grieving', 'grievous', 'griffin', 'grill', 'grille', 'grilled', 'griller',
    'grilles', 'grilling', 'grills', 'grilse', 'grim', 'grimace', 'grimaced',
    'grimaces', 'grimacing', 'grime', 'grimly', 'grimmer', 'grimmest',
    'grin', 'grind', 'grinded', 'grinder', 'grinds', 'grinning', 'grins',
    'grip', 'gripe', 'griped', 'griping', 'grips', 'grisly', 'grist', 'gristle',
    'gritty', 'grits', 'gritty', 'grizzle', 'grizzled', 'grizzly', 'groan',
    'groaned', 'groaner', 'groaning', 'groans', 'groat', 'groats', 'grocer',
    'grocers', 'groceries', 'grocery', 'grog', 'groggy', 'groins', 'grommet',
    'groom', 'groomed', 'glooming', 'grooms', 'groove', 'grooved', 'grooves',
    'grooving', 'groovy', 'grope', 'groped', 'gropes', 'groping', 'gross',
    'grossed', 'grosser', 'grossest', 'grossing', 'grossly', 'grossness',
    'grosses', 'grotesque', 'grotto', 'grottos', 'grouch', 'grouchy', 'grounded',
    'grounder', 'grounding', 'grounds', 'groundless', 'groundwork', 'group',
    'grouped', 'grouping', 'groupings', 'groups', 'grouse', 'groused', 'grouses',
    'grousing', 'grout', 'grouted', 'grouting', 'grouts', 'grove', 'groves',
    'grovel', 'groveled', 'groveling', 'grovelled', 'grovelling', 'grovels',
    'grow', 'grower', 'growers', 'growing', 'growl', 'growled', 'growling',
    'growls', 'grown', 'grows', 'growth', 'growths', 'grub', 'grubbed',
    'grubbing', 'grubby', 'grubs', 'grudge', 'grudged', 'grudges', 'grudging',
    'gruel', 'grueling', 'gruelling', 'gruesome', 'gruff', 'gruffed', 'gruffer',
    'gruffest', 'gruffly', 'gruffness', 'gruffs', 'grumble', 'grumbled',
    'grumbler', 'grumbles', 'grumbling', 'grumpily', 'grumpiness', 'grumpy',
    'grunt', 'grunted', 'grunting', 'grunts', 'guano', 'guanos', 'guarani',
    'guarantee', 'guaranteed', 'guarantees', 'guarantor', 'guaranty', 'guard',
    'guarded', 'guardedly', 'guardedness', 'guardian', 'guardians', 'guarding',
    'guards', 'guava', 'guavas', 'gubernatorial', 'gudgeon', 'gudgeons',
    'guerrilla', 'guerrillas', 'guess', 'guessed', 'guessing', 'guesswork',
    'guesses', 'guest', 'guests', 'guff', 'guffaw', 'guffawed', 'guffawing',
    'guffaws', 'guidance', 'guidances', 'guide', 'guided', 'guidebook',
    'guidebooks', 'guided', 'guideline', 'guidelines', 'guider', 'guides',
    'guiding', 'guild', 'guilder', 'guilders', 'guilds', 'guile', 'guiles',
    'guile', 'guilt', 'guiltier', 'guiltiest', 'guiltily', 'guiltiness',
    'guiltless', 'guilts', 'guilty', 'guimpe', 'guinea', 'guineas', 'guipure',
    'guise', 'guises', 'guitar', 'guitarfish', 'guitarist', 'guitarists',
    'guitars', 'gulag', 'gulags', 'gulch', 'gulches', 'gulden', 'guldens',
    'gulf', 'gulfed', 'gulfing', 'gulfs', 'gull', 'gulled', 'gullet',
    'gullets', 'gulley', 'gulleys', 'gulling', 'gullibility', 'gullible',
    'gulls', 'gully', 'gulp', 'gulped', 'gulper', 'gulpers', 'gulping',
    'gulps', 'gum', 'gumbo', 'gumbos', 'gumdrop', 'gumdrops', 'gumless',
    'gumma', 'gummata', 'gummed', 'gummer', 'gummier', 'gummiest', 'gummily',
    'gumminess', 'gumming', 'gummy', 'gumption', 'gumshoe', 'gumshoes',
    'gumtree', 'gumtrees', 'gums', 'gun', 'gunboat', 'gunboats', 'guncotton',
    'gundeck', 'gundecks', 'gundog', 'gundogs', 'gunfight', 'gunfighter',
    'gunfighters', 'gunfights', 'gunfire', 'gunflint', 'gunflints', 'gunk',
    'gunky', 'gunlock', 'gunlocks', 'gunman', 'gunmen', 'gunmetal', 'gunned',
    'gunner', 'gunneries', 'gunners', 'gunnery', 'gunning', 'gunnysack',
    'gunnysacks', 'gunplay', 'gunplays', 'gunport', 'gunports', 'gunroom',
    'gunrooms', 'gunrunner', 'gunrunners', 'gunrunning', 'guns', 'gunship',
    'gunships', 'gunshot', 'gunshots', 'gunslinger', 'gunslingers', 'gunsmith',
    'gunsmiths', 'gunstock', 'gunstocks', 'gunwale', 'gunwales', 'guppies',
    'guppy', 'gurus', 'gurgle', 'gurgled', 'gurgles', 'gurgling', 'gurnard',
    'gurnards', 'gurney', 'gurneys', 'gurus', 'gush', 'gushed', 'gusher',
    'gushers', 'gushes', 'gushier', 'gushiest', 'gushily', 'gushiness',
    'gushing', 'gushy', 'gusset', 'gusseted', 'gusseting', 'gussets', 'gussy',
    'gust', 'gusted', 'gusting', 'gusts', 'gusty', 'gut', 'gutbucket',
    'gutless', 'gutlessly', 'gutlessness', 'gutsy', 'gutta', 'guttate',
    'guttated', 'gutted', 'guttering', 'guttural', 'gutturalize', 'gutturals',
    'gutty', 'guyed', 'guying', 'guyot', 'guyots', 'guys', 'guzzle', 'guzzled',
    'guzzler', 'guzzlers', 'guzzles', 'guzzling', 'gymkhana', 'gymkhanas',
    'gym', 'gymnasia', 'gymnasium', 'gymnasiums', 'gymnast', 'gymnastic',
    'gymnastics', 'gymnasts', 'gyms', 'gyoza', 'gyppo', 'gyppums', 'gyps',
    'gypseous', 'gypsified', 'gypsiferous', 'gypsified', 'gypsophila',
    'gypsophilas', 'gypsum', 'gypsums', 'gypsy', 'gyrate', 'gyrated', 'gyrates',
    'gyrating', 'gyration', 'gyrations', 'gyratory', 'gyre', 'gyres', 'gyri',
    'gyron', 'gyrons', 'gyroplanes', 'gyroscope', 'gyroscopic', 'gyroscopes',
    'gyrus', 'gyved', 'gyves', 'gyving'
]);

/**
 * Main Password Checker Application
 */
class PasswordChecker {
    constructor() {
        this.currentPassword = '';
        this.initializeElements();
        this.attachEventListeners();
        this.initializeTheme();
        this.initializeMatrixAnimation();
    }

    /**
     * Initialize DOM elements
     */
    initializeElements() {
        // Password Input
        this.passwordInput = document.getElementById('passwordInput');
        this.togglePasswordBtn = document.getElementById('togglePasswordBtn');
        this.copyPasswordBtn = document.getElementById('copyPasswordBtn');

        // Strength Display
        this.strengthBar = document.getElementById('strengthBar');
        this.strengthText = document.getElementById('strengthText');
        this.strengthPercentage = document.getElementById('strengthPercentage');
        this.securityScore = document.getElementById('securityScore');

        // Requirements
        this.requirementElements = {
            length: document.getElementById('req-length'),
            uppercase: document.getElementById('req-uppercase'),
            lowercase: document.getElementById('req-lowercase'),
            number: document.getElementById('req-number'),
            special: document.getElementById('req-special'),
            bonus: document.getElementById('req-bonus')
        };

        // Generator
        this.generatorLength = document.getElementById('generatorLength');
        this.lengthDisplay = document.getElementById('lengthDisplay');
        this.generatorCheckboxes = {
            uppercase: document.getElementById('genUppercase'),
            lowercase: document.getElementById('genLowercase'),
            numbers: document.getElementById('genNumbers'),
            symbols: document.getElementById('genSymbols')
        };
        this.generateBtn = document.getElementById('generateBtn');
        this.generatedPassword = document.getElementById('generatedPassword');
        this.copyGeneratedBtn = document.getElementById('copyGeneratedBtn');

        // Entropy
        this.entropyBits = document.getElementById('entropyBits');
        this.combinationCount = document.getElementById('combinationCount');
        this.entropyBar = document.getElementById('entropyBar');
        this.entropyPercentage = document.getElementById('entropyPercentage');
        this.charsetInfo = document.getElementById('charsetInfo');

        // Time to Crack
        this.crackTimeOnline = document.getElementById('crackTimeOnline');
        this.crackTimeOffline = document.getElementById('crackTimeOffline');
        this.crackTimeGPU = document.getElementById('crackTimeGPU');

        // Analysis
        this.repeatedPatterns = document.getElementById('repeatedPatterns');
        this.keyboardSequences = document.getElementById('keyboardSequences');
        this.dictionaryWords = document.getElementById('dictionaryWords');
        this.commonPasswords = document.getElementById('commonPasswords');
        this.consecutiveChars = document.getElementById('consecutiveChars');
        this.warningsSection = document.getElementById('warningsSection');
        this.tipsContent = document.getElementById('tipsContent');

        // Theme & UI
        this.themeToggle = document.getElementById('themeToggle');
        this.helpButton = document.getElementById('helpButton');
        this.helpModal = document.getElementById('helpModal');
        this.modalClose = document.querySelector('.modal-close');
        this.toast = document.getElementById('toast');
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Password Input
        this.passwordInput.addEventListener('input', (e) => this.handlePasswordInput(e));
        this.togglePasswordBtn.addEventListener('click', () => this.togglePasswordVisibility());
        this.copyPasswordBtn.addEventListener('click', () => this.copyToClipboard(this.passwordInput.value));

        // Generator
        this.generatorLength.addEventListener('input', () => this.updateLengthDisplay());
        this.generateBtn.addEventListener('click', () => this.generatePassword());
        this.copyGeneratedBtn.addEventListener('click', () => this.copyToClipboard(this.generatedPassword.value));

        // Theme Toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Help Modal
        this.helpButton.addEventListener('click', () => this.openHelpModal());
        this.modalClose.addEventListener('click', () => this.closeHelpModal());
        this.helpModal.addEventListener('click', (e) => {
            if (e.target === this.helpModal) this.closeHelpModal();
        });

        // Keyboard Shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    /**
     * Handle password input
     */
    handlePasswordInput(e) {
        this.currentPassword = e.target.value;
        this.analyzePassword();
    }

    /**
     * Analyze password strength and security
     */
    analyzePassword() {
        const password = this.currentPassword;

        if (password.length === 0) {
            this.resetDisplay();
            return;
        }

        // Calculate requirements
        const requirements = this.calculateRequirements(password);
        const strength = this.calculateStrength(requirements);
        const entropy = this.calculateEntropy(password);
        const analysis = this.performAdvancedAnalysis(password);

        // Update UI
        this.updateRequirements(requirements);
        this.updateStrengthDisplay(strength);
        this.updateEntropyDisplay(entropy);
        this.updateCrackTimeDisplay(entropy);
        this.updateAnalysisDisplay(analysis);
        this.updateSecurityScore(requirements, analysis, entropy);
        this.generateSecurityTips(requirements, analysis);
        this.displayWarnings(analysis, password);
    }

    /**
     * Calculate password requirements
     */
    calculateRequirements(password) {
        return {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
            bonus: password.length >= 12
        };
    }

    /**
     * Calculate password strength (0-5)
     */
    calculateStrength(requirements) {
        let score = 0;
        if (requirements.length) score++;
        if (requirements.uppercase) score++;
        if (requirements.lowercase) score++;
        if (requirements.number) score++;
        if (requirements.special) score++;

        // Penalize if less than 8 chars (even if technically met)
        if (this.currentPassword.length < 8) score = Math.max(0, score - 2);

        return Math.min(5, score);
    }

    /**
     * Calculate Shannon entropy
     */
    calculateEntropy(password) {
        const charsets = {
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            numbers: /[0-9]/.test(password),
            special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };

        let charsetSize = 0;
        if (charsets.lowercase) charsetSize += 26;
        if (charsets.uppercase) charsetSize += 26;
        if (charsets.numbers) charsetSize += 10;
        if (charsets.special) charsetSize += 32;

        // Calculate entropy: H = log2(charsetSize^length)
        const entropy = password.length * Math.log2(charsetSize || 1);

        return {
            bits: Math.round(entropy * 100) / 100,
            charsetSize: charsetSize,
            charsets: charsets,
            combinations: Math.pow(charsetSize, password.length)
        };
    }

    /**
     * Perform advanced analysis
     */
    performAdvancedAnalysis(password) {
        return {
            repeatedPatterns: this.detectRepeatedPatterns(password),
            keyboardSequences: this.detectKeyboardSequences(password),
            dictionaryWords: this.detectDictionaryWords(password),
            commonPassword: this.isCommonPassword(password),
            consecutiveChars: this.detectConsecutiveCharacters(password)
        };
    }

    /**
     * Detect repeated patterns (e.g., "aaaa", "1111")
     */
    detectRepeatedPatterns(password) {
        const patterns = [];
        
        // Check for repeated characters
        const repeatedCharRegex = /(.)\1{2,}/g;
        let match;
        while ((match = repeatedCharRegex.exec(password)) !== null) {
            patterns.push(`"${match[0]}" (${match[0].length} times)`);
        }

        // Check for repeated substrings
        for (let i = 1; i <= password.length / 2; i++) {
            const substring = password.substring(0, i);
            if (password.split(substring).length > 2 && substring.length > 1) {
                patterns.push(`Pattern "${substring}" repeated`);
                break;
            }
        }

        return patterns;
    }

    /**
     * Detect keyboard sequences
     */
    detectKeyboardSequences(password) {
        const detected = [];
        const lowerPassword = password.toLowerCase();

        for (const sequence of KEYBOARD_SEQUENCES) {
            if (lowerPassword.includes(sequence)) {
                detected.push(`"${sequence}"`);
            }
        }

        return detected;
    }

    /**
     * Detect dictionary words
     */
    detectDictionaryWords(password) {
        const detected = [];
        const lowerPassword = password.toLowerCase();

        for (const word of DICTIONARY_WORDS) {
            if (password.length > 4 && lowerPassword.includes(word) && word.length >= 4) {
                detected.push(`"${word}"`);
                if (detected.length >= 3) break; // Limit to 3 for performance
            }
        }

        return detected;
    }

    /**
     * Check if password is common
     */
    isCommonPassword(password) {
        return COMMON_PASSWORDS.has(password.toLowerCase());
    }

    /**
     * Detect consecutive characters
     */
    detectConsecutiveCharacters(password) {
        const consecutive = [];
        
        // Alphabetic sequences
        for (let i = 0; i < password.length - 2; i++) {
            const char1 = password.charCodeAt(i);
            const char2 = password.charCodeAt(i + 1);
            const char3 = password.charCodeAt(i + 2);

            if (char2 === char1 + 1 && char3 === char2 + 1) {
                consecutive.push(password.substring(i, i + 3));
            }
        }

        return consecutive;
    }

    /**
     * Update requirements display
     */
    updateRequirements(requirements) {
        const elements = [
            { key: 'length', elem: this.requirementElements.length },
            { key: 'uppercase', elem: this.requirementElements.uppercase },
            { key: 'lowercase', elem: this.requirementElements.lowercase },
            { key: 'number', elem: this.requirementElements.number },
            { key: 'special', elem: this.requirementElements.special },
            { key: 'bonus', elem: this.requirementElements.bonus }
        ];

        elements.forEach(({ key, elem }) => {
            if (requirements[key]) {
                elem.textContent = '✓';
                elem.closest('.requirement').classList.add('met');
            } else {
                elem.textContent = '✗';
                elem.closest('.requirement').classList.remove('met');
            }
        });
    }

    /**
     * Update strength display
     */
    updateStrengthDisplay(strength) {
        const levels = [
            { text: 'Very Weak', class: 'strength-very-weak' },
            { text: 'Weak', class: 'strength-weak' },
            { text: 'Medium', class: 'strength-medium' },
            { text: 'Strong', class: 'strength-strong' },
            { text: 'Very Strong', class: 'strength-very-strong' }
        ];

        const level = levels[strength];
        
        // Update strength bar
        this.strengthBar.className = 'strength-bar ' + level.class;
        this.strengthBar.setAttribute('aria-valuenow', strength);

        // Update text
        this.strengthText.textContent = level.text;
        this.strengthPercentage.textContent = Math.round(((strength + 1) / 5) * 100) + '%';
    }

    /**
     * Update entropy display
     */
    updateEntropyDisplay(entropy) {
        this.entropyBits.textContent = entropy.bits;
        this.entropyPercentage.textContent = Math.round((entropy.bits / 128) * 100) + '%';

        // Update entropy bar
        const percentage = Math.min(100, (entropy.bits / 128) * 100);
        this.entropyBar.style.setProperty('--entropy-width', percentage + '%');

        // Format combination count
        const combinations = entropy.combinations;
        let combinationText;
        if (combinations < 1e6) {
            combinationText = Math.round(combinations).toLocaleString();
        } else if (combinations < 1e9) {
            combinationText = (combinations / 1e6).toFixed(2) + 'M';
        } else if (combinations < 1e12) {
            combinationText = (combinations / 1e9).toFixed(2) + 'B';
        } else {
            combinationText = (combinations / 1e12).toFixed(2) + 'T';
        }
        this.combinationCount.textContent = combinationText;

        // Charset information
        const charsets = [];
        if (entropy.charsets.lowercase) charsets.push('a-z');
        if (entropy.charsets.uppercase) charsets.push('A-Z');
        if (entropy.charsets.numbers) charsets.push('0-9');
        if (entropy.charsets.special) charsets.push('!@#$%^&*');
        
        this.charsetInfo.textContent = charsets.join(', ') + ` (${entropy.charsetSize} chars)`;
    }

    /**
     * Calculate and display time to crack
     */
    updateCrackTimeDisplay(entropy) {
        const scenarios = [
            { element: this.crackTimeOnline, guessesPerSecond: 100 },
            { element: this.crackTimeOffline, guessesPerSecond: 1e9 },
            { element: this.crackTimeGPU, guessesPerSecond: 1e12 }
        ];

        scenarios.forEach(({ element, guessesPerSecond }) => {
            const avgGuesses = entropy.combinations / 2;
            const seconds = avgGuesses / guessesPerSecond;
            element.textContent = this.formatTime(seconds);
        });
    }

    /**
     * Format time to readable format
     */
    formatTime(seconds) {
        if (seconds === Infinity) return '∞ (Impossible)';
        if (seconds < 1) return '< 1 second';

        const times = [
            { unit: 'year', seconds: 31536000 },
            { unit: 'month', seconds: 2592000 },
            { unit: 'week', seconds: 604800 },
            { unit: 'day', seconds: 86400 },
            { unit: 'hour', seconds: 3600 },
            { unit: 'minute', seconds: 60 },
            { unit: 'second', seconds: 1 }
        ];

        for (const time of times) {
            if (seconds >= time.seconds) {
                const value = Math.round(seconds / time.seconds);
                return `~${value} ${time.unit}${value > 1 ? 's' : ''}`;
            }
        }

        return '< 1 second';
    }

    /**
     * Update analysis display
     */
    updateAnalysisDisplay(analysis) {
        // Repeated patterns
        if (analysis.repeatedPatterns.length > 0) {
            this.repeatedPatterns.textContent = analysis.repeatedPatterns.join(', ');
            this.repeatedPatterns.classList.add('warning');
        } else {
            this.repeatedPatterns.textContent = 'None detected';
            this.repeatedPatterns.classList.remove('warning');
        }

        // Keyboard sequences
        if (analysis.keyboardSequences.length > 0) {
            this.keyboardSequences.textContent = analysis.keyboardSequences.join(', ');
            this.keyboardSequences.classList.add('danger');
        } else {
            this.keyboardSequences.textContent = 'None detected';
            this.keyboardSequences.classList.remove('danger');
        }

        // Dictionary words
        if (analysis.dictionaryWords.length > 0) {
            this.dictionaryWords.textContent = analysis.dictionaryWords.join(', ');
            this.dictionaryWords.classList.add('warning');
        } else {
            this.dictionaryWords.textContent = 'None detected';
            this.dictionaryWords.classList.remove('warning');
        }

        // Common passwords
        if (analysis.commonPassword) {
            this.commonPasswords.textContent = 'VERY COMMON!';
            this.commonPasswords.classList.add('danger');
        } else {
            this.commonPasswords.textContent = 'Safe';
            this.commonPasswords.classList.remove('danger');
        }

        // Consecutive characters
        if (analysis.consecutiveChars.length > 0) {
            this.consecutiveChars.textContent = analysis.consecutiveChars.join(', ');
            this.consecutiveChars.classList.add('warning');
        } else {
            this.consecutiveChars.textContent = 'None detected';
            this.consecutiveChars.classList.remove('warning');
        }
    }

    /**
     * Calculate comprehensive security score
     */
    updateSecurityScore(requirements, analysis, entropy) {
        let score = 0;

        // Base score from requirements (max 50)
        const metRequirements = Object.values(requirements).filter(v => v).length;
        score += (metRequirements / 5) * 50;

        // Length bonus (max 20)
        score += Math.min(20, (this.currentPassword.length / 20) * 20);

        // Entropy bonus (max 30)
        score += Math.min(30, (entropy.bits / 128) * 30);

        // Deductions for weaknesses
        if (analysis.keyboardSequences.length > 0) score -= 20;
        if (analysis.commonPassword) score -= 50;
        if (analysis.repeatedPatterns.length > 0) score -= 10;
        if (analysis.dictionaryWords.length > 0) score -= 5;
        if (analysis.consecutiveChars.length > 0) score -= 5;

        score = Math.max(0, Math.min(100, Math.round(score)));
        this.securityScore.textContent = score;
    }

    /**
     * Generate security tips based on weaknesses
     */
    generateSecurityTips(requirements, analysis) {
        const tips = [];

        if (!requirements.length) {
            tips.push('💡 Use at least 8 characters for a stronger password');
        }
        if (this.currentPassword.length < 12) {
            tips.push('💡 Consider using 12+ characters for excellent security');
        }
        if (!requirements.uppercase) {
            tips.push('💡 Add uppercase letters (A-Z) to increase complexity');
        }
        if (!requirements.lowercase) {
            tips.push('💡 Include lowercase letters (a-z)');
        }
        if (!requirements.number) {
            tips.push('💡 Add numbers (0-9) to strengthen your password');
        }
        if (!requirements.special) {
            tips.push('💡 Include special characters (!@#$%^&*) for maximum security');
        }
        if (analysis.keyboardSequences.length > 0) {
            tips.push('⚠️ Avoid keyboard patterns like "qwerty" or "123456"');
        }
        if (analysis.commonPassword) {
            tips.push('⚠️ This is a commonly used password - choose something unique');
        }
        if (analysis.repeatedPatterns.length > 0) {
            tips.push('⚠️ Avoid repeating characters (aaaa, 1111, etc.)');
        }
        if (analysis.dictionaryWords.length > 0) {
            tips.push('⚠️ Avoid dictionary words - use a mix of random characters');
        }

        if (tips.length === 0) {
            tips.push('✓ Great password! Consider using a password manager to store it securely');
        }

        this.tipsContent.innerHTML = tips.map(tip => `<div class="tip">${tip}</div>`).join('');
    }

    /**
     * Display warnings
     */
    displayWarnings(analysis, password) {
        const warnings = [];

        if (analysis.commonPassword) {
            warnings.push({
                icon: '🚨',
                text: 'This password is extremely common and easily guessable!'
            });
        }
        if (analysis.keyboardSequences.length > 0) {
            warnings.push({
                icon: '⚠️',
                text: `Avoid keyboard sequences: ${analysis.keyboardSequences.join(', ')}`
            });
        }
        if (password.length < 8) {
            warnings.push({
                icon: '⚠️',
                text: 'Password is too short. Use at least 8 characters.'
            });
        }
        if (analysis.repeatedPatterns.length > 0) {
            warnings.push({
                icon: '⚠️',
                text: `Avoid repeated patterns: ${analysis.repeatedPatterns.join(', ')}`
            });
        }

        if (warnings.length === 0) {
            this.warningsSection.innerHTML = '';
        } else {
            this.warningsSection.innerHTML = warnings.map(w => 
                `<div class="warning"><span class="warning-icon">${w.icon}</span><span class="warning-text">${w.text}</span></div>`
            ).join('');
        }
    }

    /**
     * Toggle password visibility
     */
    togglePasswordVisibility() {
        const isPassword = this.passwordInput.type === 'password';
        this.passwordInput.type = isPassword ? 'text' : 'password';
        this.togglePasswordBtn.textContent = isPassword ? '🙈' : '👁️';
    }

    /**
     * Copy text to clipboard
     */
    copyToClipboard(text) {
        if (!text) {
            this.showToast('Nothing to copy!');
            return;
        }

        navigator.clipboard.writeText(text).then(() => {
            this.showToast('✓ Copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast('✓ Copied to clipboard!');
        });
    }

    /**
     * Show toast notification
     */
    showToast(message) {
        this.toast.textContent = message;
        this.toast.classList.add('show');
        this.toast.removeAttribute('aria-hidden');
        
        setTimeout(() => {
            this.toast.classList.remove('show');
            this.toast.setAttribute('aria-hidden', 'true');
        }, 2000);
    }

    /**
     * Update length display for generator
     */
    updateLengthDisplay() {
        this.lengthDisplay.textContent = this.generatorLength.value;
    }

    /**
     * Generate strong password
     */
    generatePassword() {
        const length = parseInt(this.generatorLength.value);
        const useUppercase = this.generatorCheckboxes.uppercase.checked;
        const useLowercase = this.generatorCheckboxes.lowercase.checked;
        const useNumbers = this.generatorCheckboxes.numbers.checked;
        const useSymbols = this.generatorCheckboxes.symbols.checked;

        if (!useUppercase && !useLowercase && !useNumbers && !useSymbols) {
            this.showToast('Select at least one character type!');
            return;
        }

        let charset = '';
        if (useUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (useLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (useNumbers) charset += '0123456789';
        if (useSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

        let password = '';
        // Ensure at least one character from each selected type
        if (useUppercase) password += this.getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
        if (useLowercase) password += this.getRandomChar('abcdefghijklmnopqrstuvwxyz');
        if (useNumbers) password += this.getRandomChar('0123456789');
        if (useSymbols) password += this.getRandomChar('!@#$%^&*()_+-=[]{}|;:,.<>?');

        // Fill remaining length
        for (let i = password.length; i < length; i++) {
            password += this.getRandomChar(charset);
        }

        // Shuffle password
        password = this.shuffleString(password);

        this.generatedPassword.value = password;
        this.passwordInput.value = password;
        this.currentPassword = password;
        this.analyzePassword();
        this.showToast('Password generated!');
    }

    /**
     * Get random character from string
     */
    getRandomChar(str) {
        return str.charAt(Math.floor(Math.random() * str.length));
    }

    /**
     * Shuffle string
     */
    shuffleString(str) {
        const arr = str.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    }

    /**
     * Reset display
     */
    resetDisplay() {
        this.strengthBar.className = 'strength-bar';
        this.strengthText.textContent = 'No password entered';
        this.strengthPercentage.textContent = '0%';
        this.securityScore.textContent = '0';
        this.entropyBits.textContent = '0';
        this.combinationCount.textContent = '1';
        this.entropyPercentage.textContent = '0%';
        this.charsetInfo.textContent = 'No input yet';
        this.crackTimeOnline.textContent = '∞';
        this.crackTimeOffline.textContent = '∞';
        this.crackTimeGPU.textContent = '∞';
        this.warningsSection.innerHTML = '';
        this.tipsContent.innerHTML = '<p class="tip-placeholder">Enter a password to see personalized security recommendations.</p>';

        // Reset requirements
        Object.values(this.requirementElements).forEach(elem => {
            elem.textContent = '✗';
            elem.closest('.requirement').classList.remove('met');
        });
    }

    /**
     * Toggle theme
     */
    toggleTheme() {
        const isDark = document.body.classList.toggle('light-theme');
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
        this.themeToggle.textContent = isDark ? '☀️' : '🌙';
    }

    /**
     * Initialize theme from localStorage
     */
    initializeTheme() {
        const theme = localStorage.getItem('theme') || 'dark';
        if (theme === 'light') {
            document.body.classList.add('light-theme');
            this.themeToggle.textContent = '☀️';
        }
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboardShortcuts(e) {
        // Only trigger if no input is focused (except for specific keys)
        if (e.target === this.passwordInput) {
            if (e.key === 'v' || e.key === 'V') {
                e.preventDefault();
                this.togglePasswordVisibility();
            }
        }

        if (e.ctrlKey || e.metaKey) return;

        switch (e.key.toLowerCase()) {
            case 't':
                e.preventDefault();
                this.toggleTheme();
                break;
            case 'v':
                e.preventDefault();
                this.togglePasswordVisibility();
                break;
            case 'c':
                e.preventDefault();
                this.copyToClipboard(this.passwordInput.value);
                break;
            case 'g':
                e.preventDefault();
                this.generatePassword();
                break;
            case 'h':
                e.preventDefault();
                this.openHelpModal();
                break;
        }
    }

    /**
     * Open help modal
     */
    openHelpModal() {
        this.helpModal.classList.add('active');
        this.helpModal.removeAttribute('aria-hidden');
    }

    /**
     * Close help modal
     */
    closeHelpModal() {
        this.helpModal.classList.remove('active');
        this.helpModal.setAttribute('aria-hidden', 'true');
    }

    /**
     * Initialize Matrix animation
     */
    initializeMatrixAnimation() {
        const canvas = document.getElementById('matrixCanvas');
        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const fontSize = 10;
        const columns = Math.floor(canvas.width / fontSize);
        const drops = Array(columns).fill(0);

        const matrix = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

        const draw = () => {
            ctx.fillStyle = 'rgba(13, 17, 23, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = 'rgba(0, 255, 136, 0.1)';
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = matrix[Math.floor(Math.random() * matrix.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const animate = () => {
            draw();
            requestAnimationFrame(animate);
        };

        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
}

/**
 * Initialize application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    new PasswordChecker();
});
