// STUB 💾 DATA --------------------------------------------------------------

let heroes = [
    {
        name: "Wonder",
        type: "girl",
        damage: 5,
        health: 5,
    },
    {
        name: "Villain",
        type: "boy",
        damage: 5,
        health: 10,
    }

];

let boss = {
    health: 100,
    maxHealth: 100,
    damage: 5,
    level: 1,
};

// STUB 🧠⚡️ LOGIC -----------------------------------------------------------------

function attackMonster() {
    let totalDamage = 0;
    heroes.filter((h) => {
        totalDamage += h.damage
        boss.health -= totalDamage
        console.log(boss.health)
        if (boss.health < 0) {
            boss.health = 0
            console.warn("DUN DUN DUN")

        }
    })
    console.log(totalDamage)
    drawHealth()
}

function bossAttack() {
    heroes.forEach((hero) => {
        hero.health -= boss.damage
        console.log(hero.health)
        // let currentHealth = hero.health
        if (hero.health < 0) {
            hero.health = 0
        }

    })

    drawHealth()
    drawHeroesHealth()
}
// setInterval(bossAttack, 1000 * 5)


// STUB ✍️ DRAW TO PAGE ------------------------------------------------------
let drawBossHealthPage = document.getElementById('boss-health')
let drawHeroesHealthId = document.getElementById('-health')
function drawHealth() {
    drawBossHealthPage.innerHTML = `${boss.health}`
}

function drawHeroesHealth() {
    heroes.forEach((hero) => {
        let heroHealthElement = document.getElementById(`${hero.name}-health`)
        heroHealthElement.innerHTML = `${hero.health}`
    })
}


drawHealth()
drawHeroesHealth()


