var tl = gsap.timeline({scrollTrigger:{
    trigger: ".two",
    start: "0% 95%",
    end: "40% 50%",
    scrub: 2,
}})

tl.to("#fanta",{
    x : -480 ,
    y : 760
}, 'orange')


tl.to("#orange-slice",{
    x : -250 ,
    y : 1050
}, 'orange')

tl.to("#orange",{
    x : 300 ,
    y : 900
},'orange')

tl.to("#leaf",{
    x : 1000 ,
    y : 700,
    rotate : "-360deg"
}, 'orange')

tl.to("#leaf2",{
    x : -800,
    y : 600,
},'orange')

var tl2 = gsap.timeline({scrollTrigger:{
    trigger: ".three",
    start: "0% 60%",
    end: "20% 50%",
    scrub: 2,
}})

tl2.to("#fanta",{
    x : 3,
    y : 1530,
    scale : 0.77,
    rotate : "1deg"
},'flavour')

/*tl2.to("#leaf2",{
    y : 1100,
},'flavour')*/

/*tl2.to("#orange-slice",{
    x : 3,
    y : 1550
},'flavour')*/

tl2.to("#orange",{
    y : 1150,
    x : -100,
    scale : 0.9,
    zIndex : 2,
    rotate : "15deg"
},'flavour')

tl2.from(".apple",{
    y : 200,
    x : -200,
    opacity : 0,
    rotate : "-90deg"
},'flavour')

tl2.from("#fanta-green",{
    y : 200,
    x : -200,
    opacity : 0,
    rotate : "-90deg"
},'flavour')

tl2.from(".berry",{
    y : 200,
    x : 200,
    opacity : 0,
    rotate : "90deg"
},'flavour')

tl2.from("#fanta-blue",{
    y : 200,
    x : 200,
    opacity : 0,
    rotate : "90deg"
},'flavour')

