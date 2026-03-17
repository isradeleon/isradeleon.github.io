var developer = document.getElementById('developer');

var typewriter = new Typewriter(developer, {
    loop: true
});

typewriter
    .typeString('Mobile apps developer')
    .pauseFor(2000)
    .deleteAll()
    .typeString('Web designer')
    .pauseFor(2000)
    .deleteAll()
    .typeString('Fullstack developer')
    .pauseFor(2000)
    .start();