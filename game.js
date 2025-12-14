// ============================================
// FIREWALL DEFENSE - Tower Defense Game
// ============================================

// Game Configuration
const TILE_SIZE = 20;
const GRID_WIDTH = 32;
const GRID_HEIGHT = 32;
const GAME_WIDTH = GRID_WIDTH * TILE_SIZE;
const GAME_HEIGHT = GRID_HEIGHT * TILE_SIZE;

// ============================================
// TOWER DEFINITIONS
// ============================================
const TOWER_TYPES = {
    firewall: {
        name: "Firewall",
        description: "Basic defense. Blocks and damages incoming threats.",
        baseCost: 100,
        baseDamage: 10,
        baseRange: 3,
        baseFireRate: 1000,
        color: 0x00ffff,
        effectiveness: { script: 1.2, phishing: 1.0, trojan: 0.8, ransomware: 0.7, apt: 0.5 },
        upgradeMultiplier: 1.15
    },
    antivirus: {
        name: "Antivirus Scanner",
        description: "Damage over time. Strong vs trojans.",
        baseCost: 150,
        baseDamage: 5,
        baseRange: 2.5,
        baseFireRate: 500,
        color: 0x00ff00,
        effectiveness: { script: 0.8, phishing: 1.0, trojan: 1.5, ransomware: 1.2, apt: 0.7 },
        upgradeMultiplier: 1.12,
        dot: true,
        dotDuration: 3000,
        dotDamage: 3
    },
    ids: {
        name: "IDS",
        description: "Intrusion Detection. Slows enemies.",
        baseCost: 120,
        baseDamage: 8,
        baseRange: 3.5,
        baseFireRate: 1200,
        color: 0xffff00,
        effectiveness: { script: 1.0, phishing: 1.3, trojan: 1.0, ransomware: 0.9, apt: 0.8 },
        upgradeMultiplier: 1.14,
        slowAmount: 0.5,
        slowDuration: 2000
    },
    honeypot: {
        name: "Honeypot",
        description: "Distracts enemies, making them pause.",
        baseCost: 200,
        baseDamage: 3,
        baseRange: 4,
        baseFireRate: 2000,
        color: 0xff00ff,
        effectiveness: { script: 1.5, phishing: 0.8, trojan: 1.2, ransomware: 0.6, apt: 1.0 },
        upgradeMultiplier: 1.18,
        stunDuration: 1500
    },
    encryption: {
        name: "Encryption Node",
        description: "Area damage. Strong vs ransomware.",
        baseCost: 250,
        baseDamage: 15,
        baseRange: 2,
        baseFireRate: 1500,
        color: 0xff6600,
        effectiveness: { script: 0.7, phishing: 0.9, trojan: 1.0, ransomware: 1.8, apt: 1.2 },
        upgradeMultiplier: 1.16,
        aoe: true,
        aoeRadius: 1.5
    }
};

// ============================================
// CREEP DEFINITIONS
// ============================================
const CREEP_TYPES = {
    script: {
        name: "Script Kiddie",
        baseHealth: 30,
        baseSpeed: 60,
        baseReward: 10,
        color: 0x88ff88,
        size: 6
    },
    phishing: {
        name: "Phishing Bot",
        baseHealth: 20,
        baseSpeed: 100,
        baseReward: 15,
        color: 0x88ffff,
        size: 5
    },
    trojan: {
        name: "Trojan",
        baseHealth: 80,
        baseSpeed: 40,
        baseReward: 25,
        color: 0xffff88,
        size: 8
    },
    ransomware: {
        name: "Ransomware",
        baseHealth: 150,
        baseSpeed: 30,
        baseReward: 40,
        color: 0xff8888,
        size: 10
    },
    apt: {
        name: "APT Agent",
        baseHealth: 300,
        baseSpeed: 35,
        baseReward: 100,
        color: 0xff00ff,
        size: 12
    }
};

// ============================================
// HACKER GROUPS (Waves)
// ============================================
const HACKER_GROUPS = [
    // Early waves - easier
    { name: "Script Kiddies Anonymous", origin: "Various", reason: "Testing their new downloaded tools", difficulty: 0.5, types: ["script"] },
    { name: "PhishNet Collective", origin: "Distributed Botnet", reason: "Harvesting credentials for resale", difficulty: 0.6, types: ["script", "phishing"] },
    { name: "Nigerian Prince LLC", origin: "West Africa", reason: "Advanced fee fraud operation", difficulty: 0.7, types: ["phishing", "script"] },
    { name: "Lizard Squad Remnants", origin: "Various", reason: "DDoS-for-hire services", difficulty: 0.8, types: ["script", "phishing"] },

    // Mid waves - moderate
    { name: "Shadow Brokers", origin: "Dark Web", reason: "Exploiting leaked NSA tools", difficulty: 0.9, types: ["phishing", "trojan"] },
    { name: "Carbanak Gang", origin: "Eastern Europe", reason: "Banking system infiltration", difficulty: 1.0, types: ["trojan", "phishing"] },
    { name: "FIN7 (Carbanak)", origin: "Eastern Europe", reason: "Point-of-sale malware deployment", difficulty: 1.1, types: ["trojan", "ransomware"] },
    { name: "APT28 (Fancy Bear)", origin: "Russia", reason: "State-sponsored espionage operation", difficulty: 1.2, types: ["trojan", "apt"] },
    { name: "APT29 (Cozy Bear)", origin: "Russia", reason: "Intelligence gathering operation", difficulty: 1.3, types: ["apt", "trojan"] },

    // Hard waves
    { name: "Lazarus Group", origin: "North Korea", reason: "Financial system infiltration & crypto theft", difficulty: 1.4, types: ["ransomware", "apt"] },
    { name: "APT10 (Stone Panda)", origin: "China", reason: "Massive supply chain compromise", difficulty: 1.5, types: ["apt", "trojan"] },
    { name: "APT41 (Double Dragon)", origin: "China", reason: "Dual espionage and financial crime", difficulty: 1.6, types: ["trojan", "ransomware", "apt"] },
    { name: "Turla Group", origin: "Russia", reason: "Satellite-based C2 infrastructure attack", difficulty: 1.7, types: ["apt", "trojan"] },

    // Very hard waves
    { name: "Equation Group", origin: "Unknown (suspected NSA)", reason: "Zero-day exploit deployment", difficulty: 1.8, types: ["apt"] },
    { name: "REvil Syndicate", origin: "Dark Web", reason: "Ransomware-as-a-Service operation", difficulty: 1.9, types: ["ransomware", "trojan"] },
    { name: "DarkSide", origin: "Eastern Europe", reason: "Critical infrastructure ransom", difficulty: 2.0, types: ["ransomware", "apt"] },
    { name: "Conti Gang", origin: "Russia", reason: "Double extortion ransomware", difficulty: 2.1, types: ["ransomware", "trojan", "apt"] },
    { name: "Sandworm Team", origin: "Russia (GRU)", reason: "Critical infrastructure destruction", difficulty: 2.2, types: ["apt", "ransomware"] },

    // Boss waves
    { name: "Bureau 121", origin: "North Korea", reason: "Full spectrum cyber warfare", difficulty: 2.4, types: ["script", "phishing", "trojan", "ransomware", "apt"] },
    { name: "Unit 61398 (PLA)", origin: "China", reason: "Strategic military intelligence theft", difficulty: 2.6, types: ["apt", "trojan", "ransomware"] },
    { name: "The Collective", origin: "Global Alliance", reason: "Coordinated multi-nation assault", difficulty: 3.0, types: ["script", "phishing", "trojan", "ransomware", "apt"] }
];

// ============================================
// GAME STATE
// ============================================
let gameState = {
    currency: 500,
    wave: 0,
    totalKills: 0,
    selectedTowerType: null,
    towers: [],
    creeps: [],
    projectiles: [],
    path: [],
    grid: [],
    waveInProgress: false,
    creepsToSpawn: [],
    spawnTimer: 0,
    gameOver: false
};

// ============================================
// PHASER GAME CONFIG
// ============================================
const config = {
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    parent: 'game-container',
    backgroundColor: '#0a0a1a',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

let game = new Phaser.Game(config);
let scene;

// ============================================
// MAZE GENERATION
// ============================================
function generateMaze() {
    // Initialize grid (0 = wall, 1 = path, 2 = buildable)
    const grid = [];
    for (let y = 0; y < GRID_HEIGHT; y++) {
        grid[y] = [];
        for (let x = 0; x < GRID_WIDTH; x++) {
            grid[y][x] = 0;
        }
    }

    // Use recursive backtracking to generate maze
    const stack = [];
    const startX = 1;
    const startY = 1;

    grid[startY][startX] = 1;
    stack.push({ x: startX, y: startY });

    while (stack.length > 0) {
        const current = stack[stack.length - 1];
        const neighbors = getUnvisitedNeighbors(grid, current.x, current.y);

        if (neighbors.length === 0) {
            stack.pop();
        } else {
            const next = neighbors[Math.floor(Math.random() * neighbors.length)];
            // Carve path
            grid[next.y][next.x] = 1;
            grid[current.y + (next.y - current.y) / 2][current.x + (next.x - current.x) / 2] = 1;
            stack.push(next);
        }
    }

    // Define entry (left) and exit (right) points
    const entryY = Math.floor(GRID_HEIGHT / 2);
    const exitY = Math.floor(GRID_HEIGHT / 2);

    // Clear entry and exit
    grid[entryY][0] = 1;
    grid[entryY][1] = 1;
    grid[exitY][GRID_WIDTH - 1] = 1;
    grid[exitY][GRID_WIDTH - 2] = 1;

    // Find path from entry to exit using BFS
    const path = findPath(grid, 0, entryY, GRID_WIDTH - 1, exitY);

    // Mark buildable areas (cells adjacent to path but not on path)
    for (let y = 0; y < GRID_HEIGHT; y++) {
        for (let x = 0; x < GRID_WIDTH; x++) {
            if (grid[y][x] === 0) {
                // Check if adjacent to path
                const adjacent = [
                    { x: x - 1, y: y },
                    { x: x + 1, y: y },
                    { x: x, y: y - 1 },
                    { x: x, y: y + 1 }
                ];
                for (const adj of adjacent) {
                    if (adj.x >= 0 && adj.x < GRID_WIDTH && adj.y >= 0 && adj.y < GRID_HEIGHT) {
                        if (grid[adj.y][adj.x] === 1) {
                            grid[y][x] = 2; // Buildable
                            break;
                        }
                    }
                }
            }
        }
    }

    return { grid, path, entryY, exitY };
}

function getUnvisitedNeighbors(grid, x, y) {
    const neighbors = [];
    const directions = [
        { x: 0, y: -2 },
        { x: 0, y: 2 },
        { x: -2, y: 0 },
        { x: 2, y: 0 }
    ];

    for (const dir of directions) {
        const nx = x + dir.x;
        const ny = y + dir.y;
        if (nx > 0 && nx < GRID_WIDTH - 1 && ny > 0 && ny < GRID_HEIGHT - 1) {
            if (grid[ny][nx] === 0) {
                neighbors.push({ x: nx, y: ny });
            }
        }
    }
    return neighbors;
}

function findPath(grid, startX, startY, endX, endY) {
    const queue = [{ x: startX, y: startY, path: [{ x: startX, y: startY }] }];
    const visited = new Set();
    visited.add(`${startX},${startY}`);

    while (queue.length > 0) {
        const current = queue.shift();

        if (current.x === endX && current.y === endY) {
            return current.path;
        }

        const directions = [
            { x: 1, y: 0 },
            { x: -1, y: 0 },
            { x: 0, y: 1 },
            { x: 0, y: -1 }
        ];

        for (const dir of directions) {
            const nx = current.x + dir.x;
            const ny = current.y + dir.y;
            const key = `${nx},${ny}`;

            if (nx >= 0 && nx < GRID_WIDTH && ny >= 0 && ny < GRID_HEIGHT &&
                grid[ny][nx] === 1 && !visited.has(key)) {
                visited.add(key);
                queue.push({
                    x: nx,
                    y: ny,
                    path: [...current.path, { x: nx, y: ny }]
                });
            }
        }
    }

    // If no path found, create a simple straight path
    const simplePath = [];
    for (let x = startX; x <= endX; x++) {
        simplePath.push({ x: x, y: startY });
        grid[startY][x] = 1;
    }
    return simplePath;
}

// ============================================
// PHASER SCENE FUNCTIONS
// ============================================
function preload() {
    // No external assets needed - using graphics
}

function create() {
    scene = this;

    // Generate maze
    const mazeData = generateMaze();
    gameState.grid = mazeData.grid;
    gameState.path = mazeData.path;

    // Draw grid
    drawGrid();

    // Setup input
    this.input.on('pointerdown', handleClick);
    this.input.on('pointermove', handleHover);

    // Setup UI
    setupTowerButtons();
    updateUI();

    // Create graphics objects for projectiles
    gameState.projectileGraphics = this.add.graphics();
    gameState.creepGraphics = this.add.graphics();
    gameState.rangeGraphics = this.add.graphics();

    // Start wave button
    document.getElementById('start-wave-btn').addEventListener('click', startNextWave);
    document.getElementById('restart-btn').addEventListener('click', restartGame);
}

function drawGrid() {
    const graphics = scene.add.graphics();

    for (let y = 0; y < GRID_HEIGHT; y++) {
        for (let x = 0; x < GRID_WIDTH; x++) {
            const cellType = gameState.grid[y][x];
            const px = x * TILE_SIZE;
            const py = y * TILE_SIZE;

            if (cellType === 0) {
                // Wall
                graphics.fillStyle(0x1a1a2e, 1);
                graphics.fillRect(px, py, TILE_SIZE - 1, TILE_SIZE - 1);
            } else if (cellType === 1) {
                // Path
                graphics.fillStyle(0x16213e, 1);
                graphics.fillRect(px, py, TILE_SIZE - 1, TILE_SIZE - 1);
                // Path glow effect
                graphics.lineStyle(1, 0x0f3460, 0.5);
                graphics.strokeRect(px, py, TILE_SIZE - 1, TILE_SIZE - 1);
            } else if (cellType === 2) {
                // Buildable
                graphics.fillStyle(0x1a1a3e, 1);
                graphics.fillRect(px, py, TILE_SIZE - 1, TILE_SIZE - 1);
                graphics.lineStyle(1, 0x00ffff, 0.2);
                graphics.strokeRect(px + 2, py + 2, TILE_SIZE - 5, TILE_SIZE - 5);
            }
        }
    }

    // Draw path direction indicators
    graphics.lineStyle(2, 0x00ffff, 0.3);
    for (let i = 0; i < gameState.path.length - 1; i++) {
        const curr = gameState.path[i];
        const next = gameState.path[i + 1];
        const cx = curr.x * TILE_SIZE + TILE_SIZE / 2;
        const cy = curr.y * TILE_SIZE + TILE_SIZE / 2;
        const nx = next.x * TILE_SIZE + TILE_SIZE / 2;
        const ny = next.y * TILE_SIZE + TILE_SIZE / 2;

        // Draw small dots along path
        if (i % 3 === 0) {
            graphics.fillStyle(0x00ffff, 0.3);
            graphics.fillCircle(cx, cy, 2);
        }
    }

    // Entry point marker
    const entryX = gameState.path[0].x * TILE_SIZE + TILE_SIZE / 2;
    const entryY = gameState.path[0].y * TILE_SIZE + TILE_SIZE / 2;
    graphics.lineStyle(2, 0xff0000, 0.8);
    graphics.strokeCircle(entryX, entryY, 8);

    // Exit point marker (firewall)
    const exitX = gameState.path[gameState.path.length - 1].x * TILE_SIZE + TILE_SIZE / 2;
    const exitY = gameState.path[gameState.path.length - 1].y * TILE_SIZE + TILE_SIZE / 2;
    graphics.lineStyle(3, 0x00ff00, 0.8);
    graphics.strokeCircle(exitX, exitY, 10);
    graphics.fillStyle(0x00ff00, 0.3);
    graphics.fillCircle(exitX, exitY, 8);
}

function handleClick(pointer) {
    if (gameState.gameOver) return;

    const gridX = Math.floor(pointer.x / TILE_SIZE);
    const gridY = Math.floor(pointer.y / TILE_SIZE);

    if (gridX < 0 || gridX >= GRID_WIDTH || gridY < 0 || gridY >= GRID_HEIGHT) return;

    const cell = gameState.grid[gridY][gridX];

    // Check if clicking on existing tower
    const existingTower = gameState.towers.find(t => t.gridX === gridX && t.gridY === gridY);

    if (existingTower) {
        // Upgrade tower
        upgradeTower(existingTower);
    } else if (cell === 2 && gameState.selectedTowerType) {
        // Place new tower
        placeTower(gridX, gridY, gameState.selectedTowerType);
    }
}

function handleHover(pointer) {
    const gridX = Math.floor(pointer.x / TILE_SIZE);
    const gridY = Math.floor(pointer.y / TILE_SIZE);

    gameState.rangeGraphics.clear();

    if (gridX < 0 || gridX >= GRID_WIDTH || gridY < 0 || gridY >= GRID_HEIGHT) return;

    const existingTower = gameState.towers.find(t => t.gridX === gridX && t.gridY === gridY);

    if (existingTower) {
        // Show tower info and range
        showTowerInfo(existingTower);
        drawTowerRange(existingTower);
    } else if (gameState.selectedTowerType && gameState.grid[gridY][gridX] === 2) {
        // Show preview range
        const towerDef = TOWER_TYPES[gameState.selectedTowerType];
        const px = gridX * TILE_SIZE + TILE_SIZE / 2;
        const py = gridY * TILE_SIZE + TILE_SIZE / 2;
        gameState.rangeGraphics.lineStyle(1, towerDef.color, 0.5);
        gameState.rangeGraphics.strokeCircle(px, py, towerDef.baseRange * TILE_SIZE);
    }
}

function drawTowerRange(tower) {
    const px = tower.gridX * TILE_SIZE + TILE_SIZE / 2;
    const py = tower.gridY * TILE_SIZE + TILE_SIZE / 2;
    const towerDef = TOWER_TYPES[tower.type];
    const range = towerDef.baseRange * Math.pow(1.05, tower.level - 1) * TILE_SIZE;

    gameState.rangeGraphics.lineStyle(2, towerDef.color, 0.5);
    gameState.rangeGraphics.strokeCircle(px, py, range);
}

function showTowerInfo(tower) {
    const towerDef = TOWER_TYPES[tower.type];
    const damage = calculateTowerDamage(tower);
    const range = towerDef.baseRange * Math.pow(1.05, tower.level - 1);
    const upgradeCost = calculateUpgradeCost(tower);

    let info = `<strong style="color:${intToHex(towerDef.color)}">${towerDef.name}</strong><br>`;
    info += `Level: ${tower.level}<br>`;
    info += `Damage: ${damage.toFixed(1)}<br>`;
    info += `Range: ${range.toFixed(1)}<br>`;
    info += `Upgrade: ${formatBytes(upgradeCost)}<br><br>`;
    info += `<span class="effectiveness">Effectiveness:</span><br>`;

    for (const [type, eff] of Object.entries(towerDef.effectiveness)) {
        const className = eff > 1 ? 'eff-strong' : (eff < 1 ? 'eff-weak' : '');
        info += `<span class="${className}">vs ${CREEP_TYPES[type].name}: ${(eff * 100).toFixed(0)}%</span><br>`;
    }

    document.getElementById('tower-info').innerHTML = info;
}

function placeTower(gridX, gridY, towerType) {
    const towerDef = TOWER_TYPES[towerType];

    if (gameState.currency < towerDef.baseCost) {
        return; // Not enough currency
    }

    gameState.currency -= towerDef.baseCost;

    const tower = {
        gridX: gridX,
        gridY: gridY,
        type: towerType,
        level: 1,
        lastFire: 0,
        graphics: scene.add.graphics()
    };

    gameState.towers.push(tower);
    gameState.grid[gridY][gridX] = 3; // Mark as occupied

    drawTower(tower);
    updateUI();
}

function upgradeTower(tower) {
    const cost = calculateUpgradeCost(tower);

    if (gameState.currency < cost) {
        return; // Not enough currency
    }

    gameState.currency -= cost;
    tower.level++;

    drawTower(tower);
    showTowerInfo(tower);
    updateUI();
}

function calculateUpgradeCost(tower) {
    const towerDef = TOWER_TYPES[tower.type];
    return Math.floor(towerDef.baseCost * Math.pow(towerDef.upgradeMultiplier, tower.level));
}

function calculateTowerDamage(tower) {
    const towerDef = TOWER_TYPES[tower.type];
    return towerDef.baseDamage * Math.pow(1.1, tower.level - 1);
}

function drawTower(tower) {
    tower.graphics.clear();

    // Destroy old level text if exists
    if (tower.levelText) {
        tower.levelText.destroy();
    }

    const towerDef = TOWER_TYPES[tower.type];
    const px = tower.gridX * TILE_SIZE + TILE_SIZE / 2;
    const py = tower.gridY * TILE_SIZE + TILE_SIZE / 2;
    const size = 6 + Math.min(tower.level * 0.5, 4);

    // Base
    tower.graphics.fillStyle(0x1a1a2e, 1);
    tower.graphics.fillRect(tower.gridX * TILE_SIZE + 2, tower.gridY * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);

    // Tower body
    tower.graphics.fillStyle(towerDef.color, 0.8);
    tower.graphics.fillCircle(px, py, size);

    // Glow effect based on level
    const glowIntensity = Math.min(0.3 + tower.level * 0.02, 0.8);
    tower.graphics.lineStyle(2, towerDef.color, glowIntensity);
    tower.graphics.strokeCircle(px, py, size + 2);

    // Level indicator
    if (tower.level > 1) {
        tower.levelText = scene.add.text(px, py, tower.level.toString(), {
            fontSize: '8px',
            fontFamily: 'Courier New',
            color: '#000000'
        }).setOrigin(0.5);
    }
}

// ============================================
// WAVE SYSTEM
// ============================================
function startNextWave() {
    if (gameState.waveInProgress || gameState.gameOver) return;

    gameState.wave++;
    gameState.waveInProgress = true;

    document.getElementById('start-wave-btn').disabled = true;
    document.getElementById('start-wave-btn').textContent = 'Wave in Progress...';

    // Get hacker group for this wave
    const groupIndex = (gameState.wave - 1) % HACKER_GROUPS.length;
    const cycleMultiplier = Math.floor((gameState.wave - 1) / HACKER_GROUPS.length) + 1;
    const hackerGroup = HACKER_GROUPS[groupIndex];

    // Update UI
    document.getElementById('wave-number').textContent = gameState.wave;
    document.getElementById('hacker-group').textContent = `${hackerGroup.name} (${hackerGroup.origin})`;
    document.getElementById('attack-reason').textContent = hackerGroup.reason;

    // Generate wave composition
    const baseCreepCount = 5 + Math.floor(gameState.wave * 1.5);
    const creepsToSpawn = [];

    for (let i = 0; i < baseCreepCount; i++) {
        const creepType = hackerGroup.types[Math.floor(Math.random() * hackerGroup.types.length)];
        const creepLevel = Math.floor(1 + (gameState.wave - 1) * 0.5 * hackerGroup.difficulty * cycleMultiplier);

        creepsToSpawn.push({
            type: creepType,
            level: creepLevel + Math.floor(Math.random() * 2),
            delay: i * (300 + Math.random() * 200)
        });
    }

    gameState.creepsToSpawn = creepsToSpawn;
    gameState.spawnTimer = 0;
}

function spawnCreep(creepData) {
    const creepDef = CREEP_TYPES[creepData.type];
    const startPos = gameState.path[0];

    const creep = {
        type: creepData.type,
        level: creepData.level,
        x: startPos.x * TILE_SIZE + TILE_SIZE / 2,
        y: startPos.y * TILE_SIZE + TILE_SIZE / 2,
        health: creepDef.baseHealth * Math.pow(1.2, creepData.level - 1),
        maxHealth: creepDef.baseHealth * Math.pow(1.2, creepData.level - 1),
        speed: creepDef.baseSpeed * (1 + creepData.level * 0.02),
        reward: Math.floor(creepDef.baseReward * Math.pow(1.15, creepData.level - 1)),
        pathIndex: 0,
        slowAmount: 1,
        slowTimer: 0,
        stunTimer: 0,
        dotDamage: 0,
        dotTimer: 0
    };

    gameState.creeps.push(creep);
}

// ============================================
// GAME UPDATE LOOP
// ============================================
function update(time, delta) {
    if (gameState.gameOver) return;

    // Spawn creeps
    if (gameState.creepsToSpawn.length > 0) {
        gameState.spawnTimer += delta;

        while (gameState.creepsToSpawn.length > 0 && gameState.spawnTimer >= gameState.creepsToSpawn[0].delay) {
            spawnCreep(gameState.creepsToSpawn.shift());
        }
    }

    // Update creeps
    updateCreeps(delta);

    // Update towers
    updateTowers(time);

    // Update projectiles
    updateProjectiles(delta);

    // Draw creeps
    drawCreeps();

    // Draw projectiles
    drawProjectiles();

    // Check wave complete
    if (gameState.waveInProgress && gameState.creeps.length === 0 && gameState.creepsToSpawn.length === 0) {
        gameState.waveInProgress = false;
        document.getElementById('start-wave-btn').disabled = false;
        document.getElementById('start-wave-btn').textContent = `Start Wave ${gameState.wave + 1}`;
    }
}

function updateCreeps(delta) {
    for (let i = gameState.creeps.length - 1; i >= 0; i--) {
        const creep = gameState.creeps[i];

        // Update status effects
        if (creep.slowTimer > 0) {
            creep.slowTimer -= delta;
            if (creep.slowTimer <= 0) {
                creep.slowAmount = 1;
            }
        }

        if (creep.stunTimer > 0) {
            creep.stunTimer -= delta;
            continue; // Skip movement while stunned
        }

        if (creep.dotTimer > 0) {
            creep.dotTimer -= delta;
            creep.health -= creep.dotDamage * (delta / 1000);
        }

        // Check if dead
        if (creep.health <= 0) {
            gameState.currency += creep.reward;
            gameState.totalKills++;
            gameState.creeps.splice(i, 1);
            updateUI();
            continue;
        }

        // Move towards next path point
        if (creep.pathIndex < gameState.path.length) {
            const target = gameState.path[creep.pathIndex];
            const targetX = target.x * TILE_SIZE + TILE_SIZE / 2;
            const targetY = target.y * TILE_SIZE + TILE_SIZE / 2;

            const dx = targetX - creep.x;
            const dy = targetY - creep.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 2) {
                creep.pathIndex++;
            } else {
                const speed = creep.speed * creep.slowAmount * (delta / 1000);
                creep.x += (dx / dist) * speed;
                creep.y += (dy / dist) * speed;
            }
        }

        // Check if reached end
        if (creep.pathIndex >= gameState.path.length) {
            triggerGameOver();
            return;
        }
    }
}

function updateTowers(time) {
    for (const tower of gameState.towers) {
        const towerDef = TOWER_TYPES[tower.type];
        const fireRate = towerDef.baseFireRate / Math.pow(1.03, tower.level - 1);

        if (time - tower.lastFire < fireRate) continue;

        const range = towerDef.baseRange * Math.pow(1.05, tower.level - 1) * TILE_SIZE;
        const towerX = tower.gridX * TILE_SIZE + TILE_SIZE / 2;
        const towerY = tower.gridY * TILE_SIZE + TILE_SIZE / 2;

        // Find target
        let target = null;
        let minDist = range;

        for (const creep of gameState.creeps) {
            const dx = creep.x - towerX;
            const dy = creep.y - towerY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < minDist) {
                minDist = dist;
                target = creep;
            }
        }

        if (target) {
            tower.lastFire = time;
            fireTower(tower, target);
        }
    }
}

function fireTower(tower, target) {
    const towerDef = TOWER_TYPES[tower.type];
    const towerX = tower.gridX * TILE_SIZE + TILE_SIZE / 2;
    const towerY = tower.gridY * TILE_SIZE + TILE_SIZE / 2;

    const projectile = {
        x: towerX,
        y: towerY,
        targetId: gameState.creeps.indexOf(target),
        tower: tower,
        speed: 300,
        color: towerDef.color
    };

    gameState.projectiles.push(projectile);
}

function updateProjectiles(delta) {
    for (let i = gameState.projectiles.length - 1; i >= 0; i--) {
        const proj = gameState.projectiles[i];
        const target = gameState.creeps[proj.targetId];

        if (!target) {
            gameState.projectiles.splice(i, 1);
            continue;
        }

        const dx = target.x - proj.x;
        const dy = target.y - proj.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 5) {
            // Hit target
            applyTowerDamage(proj.tower, target);
            gameState.projectiles.splice(i, 1);
        } else {
            // Move projectile
            const speed = proj.speed * (delta / 1000);
            proj.x += (dx / dist) * speed;
            proj.y += (dy / dist) * speed;
        }
    }
}

function applyTowerDamage(tower, target) {
    const towerDef = TOWER_TYPES[tower.type];
    const baseDamage = calculateTowerDamage(tower);
    const effectiveness = towerDef.effectiveness[target.type] || 1;
    const damage = baseDamage * effectiveness;

    target.health -= damage;

    // Apply special effects
    if (towerDef.slowAmount) {
        target.slowAmount = towerDef.slowAmount;
        target.slowTimer = towerDef.slowDuration;
    }

    if (towerDef.stunDuration) {
        target.stunTimer = towerDef.stunDuration;
    }

    if (towerDef.dot) {
        target.dotDamage = towerDef.dotDamage * Math.pow(1.1, tower.level - 1);
        target.dotTimer = towerDef.dotDuration;
    }

    // AOE damage
    if (towerDef.aoe) {
        const aoeRange = towerDef.aoeRadius * TILE_SIZE;
        for (const creep of gameState.creeps) {
            if (creep === target) continue;
            const dx = creep.x - target.x;
            const dy = creep.y - target.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < aoeRange) {
                const aoeEffectiveness = towerDef.effectiveness[creep.type] || 1;
                creep.health -= damage * 0.5 * aoeEffectiveness;
            }
        }
    }
}

function drawCreeps() {
    gameState.creepGraphics.clear();

    for (const creep of gameState.creeps) {
        const creepDef = CREEP_TYPES[creep.type];
        const size = creepDef.size + Math.min(creep.level * 0.3, 4);

        // Draw creep body
        gameState.creepGraphics.fillStyle(creepDef.color, 1);
        gameState.creepGraphics.fillCircle(creep.x, creep.y, size);

        // Draw health bar
        const healthPercent = creep.health / creep.maxHealth;
        const barWidth = size * 2;
        const barHeight = 3;

        gameState.creepGraphics.fillStyle(0x333333, 1);
        gameState.creepGraphics.fillRect(creep.x - barWidth / 2, creep.y - size - 6, barWidth, barHeight);

        const healthColor = healthPercent > 0.5 ? 0x00ff00 : (healthPercent > 0.25 ? 0xffff00 : 0xff0000);
        gameState.creepGraphics.fillStyle(healthColor, 1);
        gameState.creepGraphics.fillRect(creep.x - barWidth / 2, creep.y - size - 6, barWidth * healthPercent, barHeight);

        // Status effect indicators
        if (creep.slowTimer > 0) {
            gameState.creepGraphics.lineStyle(1, 0x00ffff, 0.5);
            gameState.creepGraphics.strokeCircle(creep.x, creep.y, size + 3);
        }
        if (creep.stunTimer > 0) {
            gameState.creepGraphics.lineStyle(2, 0xffff00, 0.8);
            gameState.creepGraphics.strokeCircle(creep.x, creep.y, size + 4);
        }
    }
}

function drawProjectiles() {
    gameState.projectileGraphics.clear();

    for (const proj of gameState.projectiles) {
        gameState.projectileGraphics.fillStyle(proj.color, 1);
        gameState.projectileGraphics.fillCircle(proj.x, proj.y, 3);
    }
}

// ============================================
// UI FUNCTIONS
// ============================================
function setupTowerButtons() {
    const container = document.getElementById('tower-buttons');
    container.innerHTML = '';

    for (const [type, def] of Object.entries(TOWER_TYPES)) {
        const btn = document.createElement('button');
        btn.className = 'tower-btn';
        btn.dataset.type = type;
        btn.innerHTML = `${def.name}<span class="cost">${formatBytes(def.baseCost)}</span>`;

        btn.addEventListener('click', () => selectTower(type));
        btn.addEventListener('mouseenter', () => showTowerTypeInfo(type));

        container.appendChild(btn);
    }
}

function selectTower(type) {
    gameState.selectedTowerType = type;

    // Update button styles
    document.querySelectorAll('.tower-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.type === type);
    });
}

function showTowerTypeInfo(type) {
    const def = TOWER_TYPES[type];
    let info = `<strong style="color:${intToHex(def.color)}">${def.name}</strong><br>`;
    info += `${def.description}<br><br>`;
    info += `Cost: ${formatBytes(def.baseCost)}<br>`;
    info += `Damage: ${def.baseDamage}<br>`;
    info += `Range: ${def.baseRange}<br><br>`;
    info += `<span class="effectiveness">Effectiveness:</span><br>`;

    for (const [ctype, eff] of Object.entries(def.effectiveness)) {
        const className = eff > 1 ? 'eff-strong' : (eff < 1 ? 'eff-weak' : '');
        info += `<span class="${className}">vs ${CREEP_TYPES[ctype].name}: ${(eff * 100).toFixed(0)}%</span><br>`;
    }

    document.getElementById('tower-info').innerHTML = info;
}

function updateUI() {
    document.getElementById('currency-display').textContent = formatBytes(gameState.currency);
}

function formatBytes(bytes) {
    if (bytes < 1000) return `${bytes} B`;
    if (bytes < 1000000) return `${(bytes / 1000).toFixed(1)} KB`;
    if (bytes < 1000000000) return `${(bytes / 1000000).toFixed(2)} MB`;
    if (bytes < 1000000000000) return `${(bytes / 1000000000).toFixed(2)} GB`;
    return `${(bytes / 1000000000000).toFixed(2)} TB`;
}

function intToHex(color) {
    return '#' + color.toString(16).padStart(6, '0');
}

// ============================================
// GAME OVER
// ============================================
function triggerGameOver() {
    gameState.gameOver = true;

    document.getElementById('final-wave').textContent = gameState.wave;
    document.getElementById('final-kills').textContent = gameState.totalKills;
    document.getElementById('game-over-screen').style.display = 'flex';
}

function restartGame() {
    // Reset game state
    gameState = {
        currency: 500,
        wave: 0,
        totalKills: 0,
        selectedTowerType: null,
        towers: [],
        creeps: [],
        projectiles: [],
        path: [],
        grid: [],
        waveInProgress: false,
        creepsToSpawn: [],
        spawnTimer: 0,
        gameOver: false
    };

    // Destroy current game and restart
    game.destroy(true);
    document.getElementById('game-over-screen').style.display = 'none';
    game = new Phaser.Game(config);
}
