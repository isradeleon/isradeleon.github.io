var developer = document.getElementById('developer');

var typewriter = new Typewriter(developer, {
    loop: true
});

typewriter
/*     .typeString('Mobile Apps Developer') */
    .typeString("I'm a Software Engineer focused on Android apps development <3")
    .pauseFor(2500)
    .deleteAll()
/*     .typeString('Software Engineer') */

    .typeString("I've also worked with Full Stack WEB technologies!")
    .pauseFor(2500)
    .deleteAll()
/*     .typeString('AI Coding Enthusiast') */

    .typeString('Also an AI Software Engineering Enthusiast')
    .pauseFor(2500)
    .start();