var developer = document.getElementById('developer');

var typewriter = new Typewriter(developer, {
    loop: true
});

typewriter
/*     .typeString('Mobile Apps Developer') */
    .typeString("I'm a Software Engineer focused on Android apps development.")
    .pauseFor(2500)
    .deleteAll()
/*     .typeString('Software Engineer') */

    .typeString("I've also worked with Full Stack technologies.")
    .pauseFor(2500)
    .deleteAll()
/*     .typeString('AI Coding Enthusiast') */

    .typeString('AI Software Development Enthusiast.')
    .pauseFor(2500)
    .start();