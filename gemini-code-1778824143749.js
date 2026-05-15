import { CONFIG } from './config.js';

class Entity {
    constructor(x, y, color) {
        this.x = x; this.y = y; this.color = color;
        this.r = 15;
    }
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2); ctx.fill();
    }
}

export class Player extends Entity {
    constructor(x, y) {
        super(x, y, '#2196f3');
        this.hp = 100; this.maxHp = 100;
        this.xp = 0; this.level = 1; this.nextLevelXP = 100;
        this.worldX = x; this.worldY = y;
        this.speed = CONFIG.PLAYER_SPEED;
        this.lastHit = 0;
    }
}

export class Zombie extends Entity {
    constructor(x, y, hp) {
        super(x, y, '#4caf50');
        this.hp = hp;
    }
    update(target) {
        let angle = Math.atan2(target.y - this.y, target.x - this.x);
        this.x += Math.cos(angle) * CONFIG.ZOMBIE_SPEED;
        this.y += Math.sin(angle) * CONFIG.ZOMBIE_SPEED;
    }
}

export class Villager extends Entity {
    constructor(x, y) {
        super(x, y, '#ffeb3b');
        this.isFollowing = false;
    }
    update(player) {
        if (!this.isFollowing) return;
        let dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist > 45) {
            let angle = Math.atan2(player.y - this.y, player.x - this.x);
            this.x += Math.cos(angle) * CONFIG.VILLAGER_SPEED;
            this.y += Math.sin(angle) * CONFIG.VILLAGER_SPEED;
        }
    }
}