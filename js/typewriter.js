var developer = document.getElementById('developer');

var typewriter = new Typewriter(developer, {
    loop: true
});

typewriter
    .typeString('Mobile Apps Developer')
    .pauseFor(2000)
    .deleteAll()
    .typeString('Software Engineer')
    .pauseFor(2000)
    .deleteAll()
    .typeString('AI Coding Enthusiast')
    .pauseFor(2000)
    .start();