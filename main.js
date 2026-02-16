const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    physics: { default: 'arcade', arcade: { debug: false } },
    scene: { preload, create, update }
};

const game = new Phaser.Game(config);
let player, rituals = [], portals = [];

function preload() {
    this.load.image('player', 'assets/player.png');
    this.load.image('ritual', 'assets/ritual.png');
    this.load.image('portal', 'assets/portal.png');
}

function create() {
    const g = this.add.graphics();
    g.fillStyle(0x2a2a2a, 1);
    g.fillRect(0,0,400,300);   // Waterfront
    g.fillRect(450,0,400,300); // Canal
    g.fillRect(0,350,400,300); // Theater
    g.fillRect(450,350,400,300);// Train Station

    // Ritual tables
    rituals.push(this.add.sprite(200,150,'ritual'));
    rituals.push(this.add.sprite(650,150,'ritual'));
    rituals.push(this.add.sprite(200,500,'ritual'));
    rituals.push(this.add.sprite(650,500,'ritual'));

    // Portal
    portals.push(this.add.sprite(320,320,'portal'));

    // Player spawn
    player = this.physics.add.sprite(100,100,'player');
}

function update() {
    const cursors = this.input.keyboard.createCursorKeys();
    if(cursors.left.isDown) player.x -= 3;
    if(cursors.right.isDown) player.x += 3;
    if(cursors.up.isDown) player.y -= 3;
    if(cursors.down.isDown) player.y += 3;
}