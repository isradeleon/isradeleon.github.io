var developer = document.getElementById('developer');

var typewriter = new Typewriter(developer, {
    loop: true
});

typewriter
/*     .typeString('Mobile Apps Developer') */
    .typeString('I’m a Software Engineer who loves his craft <3')
    .pauseFor(2000)
    .deleteAll()
/*     .typeString('Software Engineer') */
    .typeString('Building software since 2017!')
    .pauseFor(2000)
    .deleteAll()
/*     .typeString('AI Coding Enthusiast') */
    .typeString('AI Software Engineering Enthusiast')
    .pauseFor(2000)
    .start();